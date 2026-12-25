import { SITE } from '../data/site';

// Search engines and AI answer engines are welcome on public pages. Account and course areas are private.
const PRIVATE = ['/thanks/', '/account/', '/course/', '/api/', '/login/', '/auth/', '/logout/'];
const BOTS = ['*', 'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'PerplexityBot', 'Google-Extended'];
export function GET() {
  const body = BOTS.map((b) => `User-agent: ${b}\nAllow: /\n${PRIVATE.map((p) => `Disallow: ${p}`).join('\n')}`).join('\n\n') + `\n\nSitemap: https://${SITE.domain}/sitemap.xml\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
