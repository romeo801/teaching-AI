// What each Stripe product unlocks. Product ids are what you put in the Payment Link's
// metadata as  product = <id>  (see README). Ids:
//   workshop:  <workshop slug>            e.g. first-ai-project
//   bundle:    bundle-<bundle slug>       e.g. bundle-get-started
//   course:    course-<course slug>       e.g. course-ai-video-ads
//   pack:      pack-ai-builder-pack
import { WORKSHOPS, BUNDLES } from './site';
import { ALL_COURSES as COURSES, PACK } from './courses/meta';

export type Item = `workshop:${string}` | `course:${string}`;

export function grants(product: string): Item[] {
  if (WORKSHOPS.some((w) => w.slug === product)) return [`workshop:${product}`];
  if (product.startsWith('bundle-')) {
    const b = BUNDLES.find((x) => x.slug === product.slice(7));
    return b ? b.workshops.map((s) => `workshop:${s}` as Item) : [];
  }
  if (product.startsWith('course-')) {
    const c = COURSES.find((x) => x.slug === product.slice(7));
    return c ? [`course:${c.slug}`] : [];
  }
  if (product === `pack-${PACK.slug}`) return PACK.courses.map((s) => `course:${s}` as Item);
  return [];
}

export function productTitle(product: string) {
  const w = WORKSHOPS.find((x) => x.slug === product);
  if (w) return w.title;
  if (product.startsWith('bundle-')) return BUNDLES.find((x) => x.slug === product.slice(7))?.title ?? product;
  if (product.startsWith('course-')) return COURSES.find((x) => x.slug === product.slice(7))?.title ?? product;
  if (product === `pack-${PACK.slug}`) return PACK.title;
  return product;
}
// List price in euros, used to sanity-check payments (discount codes may make the paid amount lower).
export function expectedPrice(product: string): number | null {
  const w = WORKSHOPS.find((x) => x.slug === product);
  if (w) return w.price;
  if (product.startsWith('bundle-')) return BUNDLES.find((x) => x.slug === product.slice(7))?.price ?? null;
  if (product.startsWith('course-')) return COURSES.find((x) => x.slug === product.slice(7))?.price ?? null;
  if (product === `pack-${PACK.slug}`) return PACK.price;
  return null;
}
export const isKnownProduct = (p: string) => grants(p).length > 0;
