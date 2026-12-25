// Writes public/_headers (security headers for static pages) from src/lib/security-headers.ts.
import { readFileSync, writeFileSync } from 'node:fs';
const src = readFileSync(new URL('../src/lib/security-headers.ts', import.meta.url), 'utf8');
const csp = [...src.matchAll(/^\s*"([^"]+)",/gm)].map((m) => m[1]).join('; ');
const rest = [...src.matchAll(/^\s*'([A-Za-z-]+)': '([^']+)',$/gm)].filter((m) => m[1] !== 'Content-Security-Policy');
const lines = ['/*', `  Content-Security-Policy: ${csp}`, ...rest.map((m) => `  ${m[1]}: ${m[2]}`)];
writeFileSync(new URL('../public/_headers', import.meta.url), lines.join('\n') + '\n');
console.log(lines.join('\n'));
