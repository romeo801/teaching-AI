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

## Accounts, courses and payments

The site is static except for these server pages (Cloudflare Worker + D1 database):

| Path | What it does |
| --- | --- |
| `/login/` | Sign in or create an account: we email a one-time link (no passwords) |
| `/auth/verify/` | The emailed link lands here; one button press finishes sign-in |
| `/account/` | "My learning": everything bought with the signed-in email |
| `/course/<slug>/…` | Course home, lessons, final check, certificate (buyers only; lesson 1 is a free preview) |
| `/api/workbook/<slug>/` | PDF workbook download (buyers only) |
| `/api/stripe/webhook/` | Stripe tells us about payments and refunds here |

Access is based on email: a purchase made with `name@example.com` appears for whoever signs in with that email.
Logged-in buyers get their email prefilled at Stripe checkout so purchases land in the right account.

### One-time setup (do these yourself; never paste keys into a chat)

1. **Database.** Created automatically on the first deploy (`d1_databases` in `wrangler.jsonc`, tables are made on first use).
   If the deploy log says it has no permission to create a D1 database: Cloudflare → Storage & databases → D1 → Create
   database named `learnbylunch`, then Worker → Settings → Bindings → add D1 binding, variable name `DB`.
2. **Sign-in emails (Resend, free tier).** Create an account at resend.com → Domains → add `learnbylunch.com` and add the
   DNS records it shows in Cloudflare DNS → API Keys → create a key → Cloudflare → Workers → teaching-ai → Settings →
   Variables and Secrets → Add → type *Secret*, name `RESEND_API_KEY`, value = the key.
3. **Stripe products.** Create a Payment Link for each product. For each link:
   - Metadata (Advanced options): `product` = the product id below. (Or put the link's `plink_…` id in `PAYMENT_LINK_PRODUCTS` in `src/data/site.ts`.)
   - After payment: redirect to `https://learnbylunch.com/thanks/`
   - Add the consent checkbox: "I agree that access starts immediately and that I lose my 14-day right of withdrawal once I open the content."
   - Paste the link URL into `PAYMENT_LINKS` in `src/data/site.ts` under the same product id.

   | Product | id | Price |
   | --- | --- | --- |
   | AI video ads | `course-ai-video-ads` | €39 |
   | Claude Code for non-coders | `course-claude-code-for-non-coders` | €49 |
   | Your first AI agent | `course-first-ai-agent` | €49 |
   | AI chatbot for your website | `course-website-ai-chatbot` | €49 |
   | AI Builder Pack (all 4) | `pack-ai-builder-pack` | €139 |
   | Any workshop | its slug, e.g. `first-ai-project` | see catalog |
   | Any bundle | `bundle-<slug>`, e.g. `bundle-get-started` | see catalog |
4. **Stripe webhook.** Stripe → Developers → Webhooks → Add endpoint `https://learnbylunch.com/api/stripe/webhook/`
   (with the final slash), events `checkout.session.completed`, `checkout.session.async_payment_succeeded`,
   `charge.refunded`. Copy its signing secret (`whsec_…`) into a Cloudflare secret named `STRIPE_WEBHOOK_SECRET`.
5. **Test with Stripe test mode** before going live: buy each product with a test card, check the email arrives, the
   course appears under My learning, and a test refund removes it.

### Changing course content

Lessons live in `src/data/courses/<slug>.ts` (blocks are typed in `types.ts`). After editing, rebuild the PDF workbooks:

```
node --experimental-strip-types scripts/export-courses.mts > /tmp/courses.json
python3 scripts/workbooks.py /tmp/courses.json
```

### Local testing

Create `.dev.vars` (not committed) with `SITE_URL=http://localhost:4321`, `DEV_SHOW_LINK=1` and
`STRIPE_WEBHOOK_SECRET=whsec_localtest123`, then `npm run build && npx astro preview`. With `DEV_SHOW_LINK=1` the
sign-in link is shown on screen on localhost only.
