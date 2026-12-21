# Afternoon AI (working name)

Static website built with [Astro](https://astro.build). No server, no database, no AI tokens. Payments go through Stripe Payment Links.

## Change things
- Name, email, company details: `src/data/site.ts`
- Payment links: `PAYMENT_LINKS` in `src/data/site.ts` (one per workshop slug, and `bundle-<slug>` for bundles)
- Workshops and bundles: `src/data/catalog.json`
- Images: `public/img/` (workshop covers are drawn by `scripts/covers.py`; run `python3 scripts/covers.py` after adding a workshop)

## Run locally
npm install
npm run dev

## Put it online (Cloudflare Pages, free)
1. Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git → pick this repository.
2. Framework preset: Astro. Build command: `npm run build`. Output folder: `dist`.
3. Deploy. Every push to `main` updates the site automatically.
4. Custom domain: Pages project → Custom domains → add your domain.

## Before launch
- Final name and domain
- Company name, address and VAT number in `src/data/site.ts`
- Choose a refund policy and get Terms and Privacy reviewed
- Create the Stripe Payment Links and set each one's redirect to `https://<domain>/thanks/`
