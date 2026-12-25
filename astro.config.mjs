import { defineConfig } from 'astro/config';
export default defineConfig({ site: 'https://learnbylunch.com', trailingSlash: 'always', build: { format: 'directory' } });
