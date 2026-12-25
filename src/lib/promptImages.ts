import { existsSync } from 'node:fs';
import { join } from 'node:path';
// Finds example images for a prompt in public/img/p/ at build time.
export function promptImages(slug: string) {
  const f = (name: string) => (existsSync(join(process.cwd(), 'public/img/p', name)) ? `/img/p/${name}` : undefined);
  return { result: f(`${slug}.webp`) ?? f(`${slug}.jpg`), basic: f(`${slug}-basic.webp`) ?? f(`${slug}-basic.jpg`) };
}
