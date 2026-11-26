import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validations";
import { isEmailConfigured, sendContactEmail } from "@/lib/email";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Best-effort per-instance rate limit (serverless instances don't share memory;
// add an edge/WAF rule or a hosted limiter for stronger protection).
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

export async function POST(req: Request) {
  const noStore = { "Cache-Control": "no-store" };
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";

  if (rateLimited(ip)) {
    return NextResponse.json({ ok: false, error: "Too many messages. Please try again later." }, { status: 429, headers: noStore });
  }

  const len = Number(req.headers.get("content-length") || 0);
  if (len > 20_000) {
    return NextResponse.json({ ok: false, error: "Message is too large." }, { status: 413, headers: noStore });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400, headers: noStore });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Please check the highlighted fields.", fields: parsed.error.flatten().fieldErrors },
      { status: 422, headers: noStore },
    );
  }

  const data = parsed.data;
  // Honeypot filled or submitted unrealistically fast → silently drop as spam
  if (data.website || Date.now() - data.startedAt < 3000) {
    return NextResponse.json({ ok: false, error: "Submission blocked. Please email us directly." }, { status: 400, headers: noStore });
  }

  if (!isEmailConfigured()) {
    return NextResponse.json(
      { ok: false, fallback: true, error: "Online form delivery isn't set up yet. Please email us directly." },
      { status: 503, headers: noStore },
    );
  }

  try {
    await sendContactEmail(data);
    return NextResponse.json({ ok: true }, { headers: noStore });
  } catch (err) {
    console.error("[contact] email delivery failed:", err instanceof Error ? err.message : "unknown");
    return NextResponse.json(
      { ok: false, fallback: true, error: "We couldn't send your message right now. Please email us directly." },
      { status: 502, headers: noStore },
    );
  }
}
