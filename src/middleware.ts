// Adds the security headers to every server-rendered response (account, courses, sign-in, API).
import { defineMiddleware } from 'astro:middleware';
import { SECURITY_HEADERS } from './lib/security-headers';

export const onRequest = defineMiddleware(async (_ctx, next) => {
  const res = await next();
  for (const [k, v] of Object.entries(SECURITY_HEADERS)) if (!res.headers.has(k)) res.headers.set(k, v);
  return res;
});
