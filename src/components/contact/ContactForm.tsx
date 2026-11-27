"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Loader2, Mail, Send } from "lucide-react";
import { inquiryTypes, type InquiryValue } from "@/data/inquiry";
import { siteConfig } from "@/config/site";
import { rateCard } from "@/data/rate-card";
import { cn } from "@/lib/utils";

type Fields = {
  name: string;
  email: string;
  phone: string;
  organization: string;
  inquiry: InquiryValue | "";
  subject: string;
  message: string;
  website: string;
};
type Errors = Partial<Record<keyof Fields, string>>;
type State = { kind: "idle" } | { kind: "sending" } | { kind: "success" } | { kind: "error"; message: string; fallback?: boolean };

const empty: Fields = { name: "", email: "", phone: "", organization: "", inquiry: "", subject: "", message: "", website: "" };

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Please enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = "Please enter a valid email address.";
  if (f.phone && !/^[+()\d\s.-]{6,40}$/.test(f.phone.trim())) e.phone = "Please enter a valid phone number.";
  if (!f.inquiry) e.inquiry = "Please choose an inquiry type.";
  if (f.subject.trim().length < 3) e.subject = "Please add a short subject.";
  if (f.message.trim().length < 10) e.message = "Please write a message of at least 10 characters.";
  return e;
}

export function ContactForm() {
  const [f, setF] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<State>({ kind: "idle" });
  const startedAt = useRef(Date.now());
  const statusRef = useRef<HTMLDivElement>(null);

  // Preselect inquiry type from ?inquiry= (keeps the page statically rendered)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("inquiry");
    const tier = rateCard.find((t) => t.id === params.get("package"));
    setF((p) => ({
      ...p,
      ...(q && inquiryTypes.some((t) => t.value === q) ? { inquiry: q as InquiryValue } : {}),
      ...(tier ? { subject: `${tier.name} advertising package` } : {}),
    }));
  }, []);

  const set = (k: keyof Fields) => (e: { target: { value: string } }) => {
    setF((p) => ({ ...p, [k]: e.target.value }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }));
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const v = validate(f);
    setErrors(v);
    if (Object.keys(v).length) {
      const first = Object.keys(v)[0];
      document.getElementById(`cf-${first}`)?.focus();
      return;
    }
    setState({ kind: "sending" });
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 20_000);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...f, startedAt: startedAt.current }),
        signal: ctrl.signal,
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; fallback?: boolean; fields?: Errors };
      if (res.ok && json.ok) {
        setState({ kind: "success" });
        setF(empty);
      } else {
        if (json.fields) {
          const fe: Errors = {};
          for (const [k, msgs] of Object.entries(json.fields)) fe[k as keyof Fields] = Array.isArray(msgs) ? msgs[0] : String(msgs);
          setErrors(fe);
        }
        setState({ kind: "error", message: json.error || "Something went wrong. Please try again.", fallback: json.fallback ?? res.status >= 500 });
      }
    } catch {
      setState({ kind: "error", message: "Network error — your message wasn't sent. Please try again or email us directly.", fallback: true });
    } finally {
      clearTimeout(timer);
      setTimeout(() => statusRef.current?.focus(), 50);
    }
  }

  const mailto = `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(f.subject || "Website inquiry")}&body=${encodeURIComponent(
    [f.message, "", f.name && `— ${f.name}`, f.phone && `Phone: ${f.phone}`, f.organization && `Business/Artist: ${f.organization}`]
      .filter((x): x is string => typeof x === "string")
      .join("\n"),
  )}`;

  const input =
    "mt-2 block w-full rounded-xl border bg-rich/60 px-4 py-3 text-cream placeholder:text-muted/50 transition focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30";
  const field = (k: keyof Fields) => cn(input, errors[k] ? "border-red/80" : "border-line");
  const Err = ({ k }: { k: keyof Fields }) =>
    errors[k] ? (
      <p id={`cf-${k}-err`} className="mt-1.5 text-sm text-orange">
        {errors[k]}
      </p>
    ) : null;
  const aria = (k: keyof Fields) => ({ "aria-invalid": Boolean(errors[k]), "aria-describedby": errors[k] ? `cf-${k}-err` : undefined });

  if (state.kind === "success") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="card flex flex-col items-center p-10 text-center outline-none">
        <CheckCircle2 className="h-14 w-14 text-gold" aria-hidden />
        <h2 className="mt-5 font-serif text-3xl font-bold">Message sent.</h2>
        <p className="mt-3 max-w-md text-muted">Thank you for reaching out to Soul 57. We&apos;ve received your message and will get back to you as soon as possible.</p>
        <button type="button" onClick={() => { startedAt.current = Date.now(); setState({ kind: "idle" }); }} className="btn-outline mt-8">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} className="card p-6 sm:p-10" aria-describedby="cf-required-note">
      <h2 className="font-serif text-3xl font-bold">Send us a message</h2>
      <p id="cf-required-note" className="mt-2 text-sm text-muted">
        Fields marked <span className="text-orange">*</span> are required.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className="text-sm font-semibold">Full Name <span className="text-orange">*</span></label>
          <input id="cf-name" name="name" autoComplete="name" required value={f.name} onChange={set("name")} className={field("name")} {...aria("name")} />
          <Err k="name" />
        </div>
        <div>
          <label htmlFor="cf-email" className="text-sm font-semibold">Email Address <span className="text-orange">*</span></label>
          <input id="cf-email" name="email" type="email" autoComplete="email" required value={f.email} onChange={set("email")} className={field("email")} {...aria("email")} />
          <Err k="email" />
        </div>
        <div>
          <label htmlFor="cf-phone" className="text-sm font-semibold">Phone Number <span className="font-normal text-muted">(optional)</span></label>
          <input id="cf-phone" name="phone" type="tel" autoComplete="tel" value={f.phone} onChange={set("phone")} className={field("phone")} {...aria("phone")} />
          <Err k="phone" />
        </div>
        <div>
          <label htmlFor="cf-organization" className="text-sm font-semibold">Business or Artist Name <span className="font-normal text-muted">(optional)</span></label>
          <input id="cf-organization" name="organization" autoComplete="organization" value={f.organization} onChange={set("organization")} className={field("organization")} />
        </div>
        <div>
          <label htmlFor="cf-inquiry" className="text-sm font-semibold">Inquiry Type <span className="text-orange">*</span></label>
          <select id="cf-inquiry" name="inquiry" required value={f.inquiry} onChange={set("inquiry")} className={cn(field("inquiry"), "appearance-none")} {...aria("inquiry")}>
            <option value="" disabled>Select an option</option>
            {inquiryTypes.map((t) => (
              <option key={t.value} value={t.value}>{t.label}</option>
            ))}
          </select>
          <Err k="inquiry" />
        </div>
        <div>
          <label htmlFor="cf-subject" className="text-sm font-semibold">Subject <span className="text-orange">*</span></label>
          <input id="cf-subject" name="subject" required maxLength={150} value={f.subject} onChange={set("subject")} className={field("subject")} {...aria("subject")} />
          <Err k="subject" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="cf-message" className="text-sm font-semibold">Message <span className="text-orange">*</span></label>
          <textarea id="cf-message" name="message" rows={6} required maxLength={5000} value={f.message} onChange={set("message")} className={cn(field("message"), "resize-y")} {...aria("message")} />
          <Err k="message" />
        </div>
        {/* Honeypot — hidden from people, tempting to bots */}
        <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label htmlFor="cf-website">Website</label>
          <input id="cf-website" name="website" tabIndex={-1} autoComplete="off" value={f.website} onChange={set("website")} />
        </div>
      </div>

      <div ref={statusRef} tabIndex={-1} aria-live="assertive" className="outline-none">
        {state.kind === "error" && (
          <div role="alert" className="mt-6 rounded-xl border border-orange/40 bg-orange/10 p-4 text-sm">
            <p className="flex items-start gap-2 text-cream">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-orange" aria-hidden />
              {state.message}
            </p>
            {state.fallback && (
              <a href={mailto} className="mt-3 inline-flex items-center gap-2 font-bold text-gold underline underline-offset-4">
                <Mail className="h-4 w-4" /> Email {siteConfig.contact.email} instead
              </a>
            )}
          </div>
        )}
      </div>

      <button type="submit" disabled={state.kind === "sending"} className="btn-primary mt-8 w-full disabled:cursor-wait disabled:opacity-70 sm:w-auto">
        {state.kind === "sending" ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
        {state.kind === "sending" ? "Sending…" : "Send Message"}
      </button>
    </form>
  );
}
