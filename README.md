# GramConnect North East

© 2026 Unthav. All rights reserved. Design: "Hills and Mist".

A Next.js 16 (App Router, React 19) site for rural producers of the eight North-Eastern states: a catalogue of GI-recognised products, a client-side listing builder with a presentation score, and an anonymous randomised pilot study. Built for NE-REICON 2026.

## Run locally
```bash
npm install
npm run dev     # http://localhost:3000
```

## Deploy: GitHub + Vercel
1. Create a GitHub repository and push this folder (`git init && git add . && git commit -m "GramConnect NE" && git remote add origin <url> && git push -u origin main`).
2. In Vercel choose **Add New > Project**, import the repository and click **Deploy**. No build settings are needed.
3. Optional but recommended for the study: in your Vercel project open **Storage / Marketplace**, add **Upstash Redis**, and make sure `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` (or the `KV_REST_API_URL` / `KV_REST_API_TOKEN` pair Vercel may create) are set. Without them the study runs in demo mode and resets when the server restarts.
4. Set `NEXT_PUBLIC_SITE_URL` to your live address (used for sitemap and social previews), then redeploy.

## Privacy & security by design
- Only aggregate counters are stored (n, rating sums, difference sums). No per-person records, IPs, cookies, accounts or analytics.
- No third-party requests: fonts bundled via @fontsource (DM Sans, DM Serif Display), no CDN, no analytics. Security headers in `next.config.mjs`: restrictive CSP (self only), HSTS, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy.
- API checks same-origin, content type, size, JSON shape and rating ranges, caps request rate per server instance, and drops bot submissions via a honeypot field.
- Recommended: turn on Vercel Firewall rate limiting for `/api/study`.

## Structure
`app/` pages and API route, `components/` interactive parts, `lib/data.js` all catalogue data and sources (edit here to add products), `lib/store.js` aggregate storage.

## Limits
The study is a pilot with a self-selected sample. Verify GI and authorised-user status with the IP India GI Registry. A full trial needs ethics approval and participant consent.
