import { SITE, WORKSHOPS, BUNDLES } from '../data/site';
import { GUIDES } from '../data/guides';

// Every public page, so search engines find them all.
export function GET() {
  const origin = `https://${SITE.domain}`;
  const today = new Date().toISOString().slice(0, 10);
  const paths = [
    '/', '/learn/', '/bundles/', '/teams/', '/guides/', '/help/', '/terms/', '/privacy/', '/refunds/',
    ...WORKSHOPS.map((w) => `/learn/${w.slug}/`),
    ...BUNDLES.map((b) => `/bundles/${b.slug}/`),
    ...GUIDES.map((g) => `/guides/${g.slug}/`),
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths
    .map((p) => `  <url><loc>${origin}${p}</loc><lastmod>${today}</lastmod></url>`)
    .join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
