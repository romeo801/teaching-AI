import catalog from './catalog.json';

// Change these in one place. Nothing here is secret.
export const SITE = {
  name: 'Afternoon AI', // working name: check trademark and domain before launch
  tagline: 'Learn one useful AI skill this afternoon.',
  domain: 'afternoon-ai.com', // placeholder until the domain is bought
  email: 'hello@afternoon-ai.com', // placeholder
  company: '[Company name]', // required by EU law before launch
  address: '[Street, postcode, city, country]', // required by EU law before launch
  vat: '[VAT number]',
};

// Money-back guarantee shown next to every buy button. Set to 0 to hide it everywhere.
// Must match the refund policy you publish.
export const GUARANTEE_DAYS = 0; // no money-back guarantee: refunds only for technical problems (see /refunds/)

// Real customer quotes only, with permission. The section stays hidden while this is empty.
export const TESTIMONIALS: { quote: string; name: string; role: string }[] = [];

// Stripe Payment Links. Create one per product in Stripe (Payment Links),
// set its "After payment" redirect to https://<domain>/thanks/, then paste the link here.
// Workshops use their slug; bundles use "bundle-<slug>".
export const PAYMENT_LINKS: Record<string, string> = {
  // 'first-ai-project': 'https://buy.stripe.com/...',
};

export type Workshop = (typeof catalog.workshops)[number];
export type Bundle = (typeof catalog.bundles)[number];

export const GOALS = catalog.goals as Record<string, string>;
export const WORKSHOPS: Workshop[] = catalog.workshops;
export const BUNDLES: Bundle[] = catalog.bundles;
export const BY_SLUG = Object.fromEntries(WORKSHOPS.map((w) => [w.slug, w]));

export const eur = (x: number) => '€' + (Number.isInteger(x) ? String(x) : x.toFixed(2));
export const bundleWorth = (b: Bundle) => b.workshops.reduce((s, slug) => s + (BY_SLUG[slug]?.price ?? 0), 0);
export const lengthLabel = (w: Workshop) => (w.length === 'Recorded' ? 'Self-paced video' : `${w.length} of video`);
