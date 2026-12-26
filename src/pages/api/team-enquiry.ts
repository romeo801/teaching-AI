// Team training enquiry from /teams/: saved in the database and emailed to the site owner.
export const prerender = false;
import type { APIRoute } from 'astro';
import { sameOrigin, validEmail, normEmail } from '../../lib/server/auth';
import { db, ensureSchema, rateLimit, now } from '../../lib/server/db';
import { clientIp } from '../../lib/server/http';
import { randomToken } from '../../lib/server/crypto';
import { sendEmail, teamEnquiryEmail } from '../../lib/server/email';
import { SITE } from '../../data/site';

const SIZES = ['1–5', '6–20', '21–50', '51–200', 'More than 200'];
const FORMATS = ['Online', 'On-site', 'Not sure yet'];
const clean = (v: FormDataEntryValue | null, max: number) => String(v ?? '').replace(/[\u0000-\u0008\u000b-\u001f]/g, '').trim().slice(0, max);

export const POST: APIRoute = async ({ request, redirect }) => {
  if (!sameOrigin(request)) return new Response('Forbidden', { status: 403 });
  const form = await request.formData();
  // Bots fill the hidden field; real people never see it.
  if (clean(form.get('website'), 200)) return redirect('/teams/?sent=1#enquiry', 303);
  const f = {
    name: clean(form.get('name'), 80),
    email: normEmail(clean(form.get('email'), 254)),
    company: clean(form.get('company'), 120),
    size: SIZES.includes(clean(form.get('size'), 20)) ? clean(form.get('size'), 20) : '',
    format: FORMATS.includes(clean(form.get('format'), 20)) ? clean(form.get('format'), 20) : '',
    message: clean(form.get('message'), 2000),
  };
  if (!f.name || !validEmail(f.email)) return redirect('/teams/?error=1#enquiry', 303);
  if (!(await rateLimit(`team:${clientIp(request)}`, 5, 3_600_000))) return redirect('/teams/?error=limit#enquiry', 303);
  await ensureSchema();
  await db().prepare('INSERT INTO team_enquiries (id, name, email, company, size, format, message, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
    .bind(randomToken(12), f.name, f.email, f.company, f.size, f.format, f.message, now()).run();
  const m = teamEnquiryEmail(f);
  await sendEmail(SITE.email, m.subject, m.html, m.text);
  return redirect('/teams/?sent=1#enquiry', 303);
};
