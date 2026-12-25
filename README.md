# Learn by Lunch (learnbylunch.com)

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

## Test before every change goes live
npm run build && npm run preview   # in one terminal
python3 tests/check_site.py        # in another (needs: pip install playwright && playwright install chromium)
Checks every page at 320, 390, 768 and 1440 px: broken links and images, sideways scrolling,
headings, page titles, accessibility (axe-core), the phone menu, FAQ, sticky buy bar and the 404 page.
