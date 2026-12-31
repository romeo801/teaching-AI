import { SITE, WORKSHOPS, BUNDLES } from '../data/site';
import { GUIDES } from '../data/guides';
import { PROMPTS } from '../data/prompts';
import { COLLECTIONS } from '../data/collections';
import { ALL_COURSES as COURSES } from '../data/courses/meta';
import { promptImages } from '../lib/promptImages';

// Every public page, so search engines find them all.
// lastmod is only given where we know when the page really changed (guides, courses), because
// search engines ignore lastmod dates that change on every build. Prompt pages list their example images.
type Entry = { path: string; lastmod?: string; images?: { loc: string; title: string }[] };
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function GET() {
  const origin = `https://${SITE.domain}`;
  const entries: Entry[] = [
    ...['/', '/courses/', '/courses/ai-builder-pack/', '/learn/', '/bundles/', '/teams/', '/prompts/', '/guides/', '/about/', '/help/', '/terms/', '/privacy/', '/refunds/'].map((path) => ({ path })),
    ...WORKSHOPS.map((w) => ({ path: `/learn/${w.slug}/`, images: [{ loc: w.image, title: w.title }] })),
    ...BUNDLES.map((b) => ({ path: `/bundles/${b.slug}/` })),
    ...GUIDES.map((g) => ({ path: `/guides/${g.slug}/`, lastmod: g.updated ?? g.published })),
    ...COURSES.map((c) => ({ path: `/courses/${c.slug}/`, lastmod: c.updated, images: [{ loc: c.image, title: c.title }] })),
    ...COLLECTIONS.map((c) => ({ path: `/${c.slug}/` })),
    ...PROMPTS.map((p) => {
      const im = promptImages(p.slug);
      const images = [
        ...(im.result ? [{ loc: im.result, title: `${p.title}: result of the full prompt` }] : []),
        ...(im.basic ? [{ loc: im.basic, title: `${p.title}: result of a basic prompt` }] : []),
      ];
      return { path: `/prompts/${p.slug}/`, images };
    }),
  ];
  const url = (e: Entry) =>
    `  <url><loc>${origin}${e.path}</loc>${e.lastmod ? `<lastmod>${e.lastmod}</lastmod>` : ''}${(e.images ?? [])
      .map((i) => `<image:image><image:loc>${origin}${i.loc}</image:loc><image:title>${esc(i.title)}</image:title></image:image>`)
      .join('')}</url>`;
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${entries.map(url).join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
