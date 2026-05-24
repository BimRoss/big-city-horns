# Big City Horns

Modern marketing site for **Big City Horns** — a 9-piece wedding & event band based in East Amherst, NY (bigcityhorns.com).

Lives at **https://horns.makeacompany.ai**. Built to replace the brochure-style Squarespace site with a real lead funnel, proper SEO, and a contact flow that captures inquiries instead of bouncing visitors to a Gmail address.

## What's in here

- **Next.js 15 (App Router)** with static export — deploys cleanly to Cloudflare Pages.
- **Tailwind CSS** for styling. Brand palette in `tailwind.config.ts`.
- **Cloudflare Pages Function** at `functions/api/contact.ts` — handles the contact form server-side and emails submissions via Resend.
- **Schema.org `MusicGroup` JSON-LD**, OpenGraph, Twitter Card, sitemap, robots.txt — all the SEO basics the existing site is missing.
- **Honeypot anti-spam** on the contact form.

## Local dev

```bash
npm install
npm run dev
```

## Build

```bash
npm run build   # outputs to ./out
```

## Deploy

The repo is wired to Cloudflare Pages. Pushes to `main` trigger a build.

### Required env vars (Cloudflare Pages → Settings → Environment Variables)

| Name             | Example                              | Notes |
| ---------------- | ------------------------------------ | ----- |
| `RESEND_API_KEY` | `re_…`                               | Get from resend.com |
| `CONTACT_TO`     | `Thebigcityhorns@gmail.com`          | Where inquiries land |
| `CONTACT_FROM`   | `inquiries@horns.makeacompany.ai`    | Must be a verified Resend sender |

### Build settings

- Build command: `npm run build`
- Output directory: `out`
- Node version: 20+

## Feedback this site addresses (vs. bigcityhorns.com)

- **Real contact form** with qualifying questions (date, venue, guest count, event type) instead of a Gmail address.
- **Meta title + description + OG tags + LocalBusiness JSON-LD** for SEO and shareable link previews.
- **Service area** listed (Buffalo, WNY, Toronto, national) instead of just East Amherst.
- **Awards/social proof at the fold** — Top 5%, Couples' Choice — instead of buried in a sub-page.
- **Video-first hero** placeholder ready for a real sizzle reel embed.
- **Song list teaser** to satisfy genre-shoppers.
- **Image alt text and semantic HTML** throughout.

## Roadmap (suggested next steps)

- Drop real photos/video into `public/` and `<Gallery />`.
- Wire Google Business Profile and claim/optimize Knot + WeddingWire listings (off-site work).
- Add a `/real-weddings/<venue>` blog template — venue-spotlight SEO engine.
- Pricing or "Starts at $X" tier to reduce price-shopper bounce.
