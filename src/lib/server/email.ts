// Sends emails through Resend (https://resend.com). Without a key, emails are only logged.
import { env } from './env';

export async function sendEmail(to: string, subject: string, html: string, text: string) {
  if (!env.RESEND_API_KEY) {
    console.log(`[email not sent: no RESEND_API_KEY] to=${to} subject=${subject}\n${text}`);
    return { ok: false, skipped: true };
  }
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: env.EMAIL_FROM, to: [to], subject, html, text }),
  });
  if (!r.ok) console.error('Resend error', r.status, await r.text());
  return { ok: r.ok, skipped: false };
}

const wrap = (body: string) => `<!doctype html><html><body style="margin:0;background:#f4f6ef;font-family:Arial,Helvetica,sans-serif;color:#1f1a16">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:32px 16px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:#fbfcf8;border-radius:16px;padding:32px">
<tr><td style="font-size:18px;font-weight:bold;padding-bottom:20px">Learn by Lunch</td></tr>
<tr><td style="font-size:16px;line-height:1.6">${body}</td></tr></table>
<p style="font-size:12px;color:#5e5751;margin-top:16px">You get this email because someone entered this address at learnbylunch.com. If it wasn't you, ignore it.</p>
</td></tr></table></body></html>`;
const button = (href: string, label: string) =>
  `<p style="margin:24px 0"><a href="${href}" style="background:#05804a;color:#ffffff;text-decoration:none;font-weight:bold;padding:14px 22px;border-radius:999px;display:inline-block">${label}</a></p>`;

export function signInEmail(link: string) {
  return {
    subject: 'Your Learn by Lunch sign-in link',
    html: wrap(`<p>Click the button to sign in. The link works once and expires in 20 minutes.</p>${button(link, 'Sign in to Learn by Lunch')}<p style="font-size:13px;color:#5e5751">Or copy this link into your browser:<br>${link}</p>`),
    text: `Sign in to Learn by Lunch (the link works once and expires in 20 minutes):\n${link}`,
  };
}
export function purchaseEmail(link: string, productTitle: string) {
  return {
    subject: `You're in: ${productTitle}`,
    html: wrap(`<p>Thank you for your order. <strong>${productTitle}</strong> is ready in your account.</p>${button(link, 'Open my course')}<p style="font-size:13px;color:#5e5751">This sign-in link works once and expires in 7 days. After that, sign in any time at learnbylunch.com/login with this email address.</p>`),
    text: `Thank you for your order. ${productTitle} is ready in your account.\nOpen it here (link works once, expires in 7 days): ${link}\nLater, sign in at https://learnbylunch.com/login/ with this email address.`,
  };
}
