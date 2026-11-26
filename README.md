# 57 Years of Soul Music Radio (Soul 57) — Website

Next.js 15 (App Router) · TypeScript · Tailwind CSS 4 · Framer Motion · Lucide. No database, no admin panel, no authentication.

## Quick start

```bash
npm install
cp .env.example .env.local   # then fill values
npm run dev                  # http://localhost:3000
npm run typecheck && npm run lint && npm run build
```

Deploy to Vercel: import the project, add the env vars below, and deploy.

## Pages
`/` · `/about` · `/services` · `/contact` · utility pages: `/payment/success`, `/payment/cancel`, `/privacy`, `/terms`.

## Content
All copy and data are in `src/config/*` and `src/data/*`. Social profile URLs are in `src/config/site.ts` (`social`). Leave them empty until confirmed, because empty links are never shown.

## Live radio (verified 26 Nov 2026)
The broadcaster is **Centova Cast on Asura Hosting** (account `yearsofs`).

| Purpose | URL |
|---|---|
| Station page / external player | `https://cast4.asurahosting.com:2199/start/yearsofs/` |
| HTTPS audio stream (audio/mpeg, CORS open) | `https://cast4.my-control-panel.com/proxy/yearsofs/stream` |
| Now Playing JSON (CORS open) | `https://cast4.asurahosting.com:2199/external/rpc.php?m=streaminfo.get&username=yearsofs` |

The raw origin `http://65.109.81.84:7375/stream` uses HTTP only, so browsers block it on an HTTPS site. Use the proxy URL instead.

- A single global `<audio>` sits in `RadioPlayerProvider` (root layout), so playback continues across page navigation.
- The stream connects only after the listener presses play. Pausing drops the connection.
- Now Playing is polled every 30s only while the stream is playing. If metadata is unavailable, the player shows the station name.
- If the stream host changes, update the `NEXT_PUBLIC_RADIO_*` vars **and** the allowed origins in `next.config.ts` (CSP).

## Contact form
`POST /api/contact` validates input with Zod, uses a honeypot and timing check, rate-limits per instance, and sends through SMTP (nodemailer). Nothing is stored.
If the SMTP vars are missing, the form returns a clear error and offers a pre-filled `mailto:` fallback. It never shows a fake success message.

## Payments (Stripe Checkout, proposed and pending client approval)
Payments are **disabled by default** (`NEXT_PUBLIC_PAYMENTS_ENABLED=false`). No prices are invented.
- Recommended: create quote-specific **Stripe Payment Links** in the Stripe Dashboard and send them to customers.
- Optional dynamic checkout: add approved items to `approvedProducts` in `src/config/payment.ts`. `POST /api/checkout` accepts only those keys. Amounts come from the server and are never taken from the client.
- `/payment/success` checks the Checkout Session with Stripe on the server before it shows "confirmed".
- Use test keys (`sk_test_…`) during development.

## Still needed from the client before launch
1. **Original logo file** (high-res PNG/SVG). The current `public/images/logo.*` and favicons are cropped from the design mock-up.
2. **Final photography.** The hero image is taken from the client design reference. Era, service and banner images are graded Unsplash placeholders and do not show real artists or staff.
3. **SMTP credentials** (for example a Gmail app password or a transactional email provider).
4. **Payment decision:** gateway, currency, services and prices, and Stripe keys.
5. **Confirmed social media profile URLs.**
6. **Owner or legal review** of `/privacy` and `/terms` (currently drafts).

## Environment variables
See `.env.example`. Server-only secrets (`SMTP_*`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`) never reach the browser. The site builds and runs without them.
