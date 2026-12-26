// Finds example images for a prompt in public/img/p/ at build time.
// import.meta.glob is resolved by Vite during the build, so it works during prerendering on any runtime.
const files = new Set(Object.keys(import.meta.glob('/public/img/p/*.{webp,jpg}', { query: '?url', import: 'default' })).map((k) => k.replace('/public/img/p/', '')));
export function promptImages(slug: string) {
  const f = (name: string) => (files.has(name) ? `/img/p/${name}` : undefined);
  return { result: f(`${slug}.webp`) ?? f(`${slug}.jpg`), basic: f(`${slug}-basic.webp`) ?? f(`${slug}-basic.jpg`) };
}
