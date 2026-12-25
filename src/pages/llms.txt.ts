import { SITE, WORKSHOPS, BUNDLES, eur, lengthLabel } from '../data/site';
import { GUIDES } from '../data/guides';
import { PROMPTS, FIELDS, kw } from '../data/prompts';
import { COLLECTIONS } from '../data/collections';
import { COURSES } from '../data/courses/meta';

// A plain-text summary for AI assistants (llms.txt convention).
export function GET() {
  const o = `https://${SITE.domain}`;
  const body = `# ${SITE.name}

> ${SITE.name} sells recorded, two-hour AI workshops for beginners and professionals, and runs live 2-hour AI workshops for company teams. Each workshop walks through one real project step by step, with the prompts and files included. No coding is needed. Prices are one-time payments in euros.

## Workshops
${WORKSHOPS.map((w) => `- [${w.title}](${o}/learn/${w.slug}/): ${w.promise} ${lengthLabel(w)}, ${w.level}, ${eur(w.price)}. Tools: ${w.tools.join(', ')}.`).join('\n')}

## Bundles
${BUNDLES.map((b) => `- [${b.title}](${o}/bundles/${b.slug}/): ${b.promise} ${b.workshops.length} workshops for ${eur(b.price)}.`).join('\n')}

## Guides
${GUIDES.map((g) => `- [${g.title}](${o}/guides/${g.slug}/): ${g.description}`).join('\n')}

## Free prompt library
Free copy-and-paste AI prompts with fill-in blanks and examples: ${o}/prompts/

### Collections
${COLLECTIONS.map((c) => `- [${c.keyword}](${o}/${c.slug}/): ${c.answer}`).join('\n')}

### Prompts
${PROMPTS.map((p) => `- [${kw(p)}](${o}/prompts/${p.slug}/) (${FIELDS[p.field]}, ${p.group}): ${p.summary}`).join('\n')}

## Hands-on courses (interactive, written, with PDF workbook)
${COURSES.map((c) => `- [${c.title}](${o}/courses/${c.slug}/): ${c.promise} €${c.price}.`).join('\n')}

## For companies
- [Live AI workshops for teams](${o}/teams/): a 2-hour hands-on session online or on-site, tailored to the team's own work, from €990 per session.

## Policies
- [Refund policy](${o}/refunds/): workshops are digital content; refunds only if there is a technical problem with the videos.
- Contact: ${SITE.email}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
