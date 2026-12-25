import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';

// Pages are prerendered (static) by default. Pages that need the logged-in user
// (account, courses, API) opt out with `export const prerender = false`.
export default defineConfig({
  site: 'https://learnbylunch.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  adapter: cloudflare({ imageService: 'passthrough' }),
  session: false,
});
