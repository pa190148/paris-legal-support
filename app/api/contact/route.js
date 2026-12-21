import { createClient } from '@supabase/supabase-js';
import nodemailer from 'nodemailer';

export const runtime = 'nodejs';

// Best-effort in-memory throttle (per server instance). Fine for a low-traffic site.
const hits = new Map();
function throttled(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const clean = (v, max) => String(v ?? '').trim().slice(0, max);
const escapeHtml = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nl2br = (s) => escapeHtml(s).replace(/\n/g, '<br>');

let cachedTransport;
function getTransport() {
  if (cachedTransport) return cachedTransport;
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 587);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!host || !user || !pass) return null;
  cachedTransport = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });
  return cachedTransport;
}

export async function POST(req) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  if (throttled(ip)) return Response.json({ error: 'Too many requests. Please try again later.' }, { status: 429 });

  let body;
  try { body = await req.json(); } catch { return Response.json({ error: 'Invalid request.' }, { status: 400 }); }

  // Honeypot: pretend success so bots move on
  if (body.website) return Response.json({ ok: true });

  const row = {
    name: clean(body.name, 120),
    email: clean(body.email, 200),
    firm: clean(body.firm, 200) || null,
    state: clean(body.state, 60) || null,
    service: clean(body.service, 60) || null,
    message: clean(body.message, 4000),
  };
  if (!row.name || !row.message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(row.email)) {
    return Response.json({ error: 'Please complete all required fields with a valid email.' }, { status: 400 });
  }

  const notifyTo = process.env.CONTACT_TO_EMAIL || 'info@parislegalsupport.com';
  // The SMTP login is the real mailbox (e.g. mackenzie@parislegalsupport.com); MAIL_FROM lets that
  // mailbox send as one of its configured aliases (e.g. info@parislegalsupport.com) instead.
  const senderUser = process.env.SMTP_USER;
  const displayFrom = process.env.MAIL_FROM || senderUser;
  const fromAddress = displayFrom ? `"Paris Legal Support" <${displayFrom}>` : null;

  let emailSent = false;
  const transport = getTransport();
  if (transport && fromAddress) {
    try {
      // Notification to Mackenzie, with reply-to set to the submitter so replying goes straight to them.
      await transport.sendMail({
        from: fromAddress,
        to: notifyTo,
        replyTo: row.email,
        subject: `New inquiry from ${row.name}${row.firm ? ` (${row.firm})` : ''}`,
        text: [
          `Name: ${row.name}`,
          `Email: ${row.email}`,
          `Firm: ${row.firm || '-'}`,
          `State: ${row.state || '-'}`,
          `Service: ${row.service || '-'}`,
          '',
          'Message:',
          row.message,
        ].join('\n'),
        html: `
          <p><strong>Name:</strong> ${escapeHtml(row.name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(row.email)}</p>
          <p><strong>Firm:</strong> ${escapeHtml(row.firm || '-')}</p>
          <p><strong>State:</strong> ${escapeHtml(row.state || '-')}</p>
          <p><strong>Service:</strong> ${escapeHtml(row.service || '-')}</p>
          <p><strong>Message:</strong><br>${nl2br(row.message)}</p>
        `,
      });
      emailSent = true;

      // Auto-reply to the person who submitted the form.
      await transport.sendMail({
        from: fromAddress,
        to: row.email,
        subject: 'Thanks for reaching out — Paris Legal Support',
        text: [
          `Hi ${row.name},`,
          '',
          'Thank you for reaching out to Paris Legal Support. I received your message and will reply within one business day with a scope and quote.',
          '',
          'For reference, here is what you sent:',
          row.message,
          '',
          'Best,',
          'Mackenzie Paris',
          'Paris Legal Support',
          notifyTo,
        ].join('\n'),
        html: `
          <p>Hi ${escapeHtml(row.name)},</p>
          <p>Thank you for reaching out to Paris Legal Support. I received your message and will reply within one business day with a scope and quote.</p>
          <p style="color:#5b6577;font-size:.9em">For reference, here is what you sent:<br>${nl2br(row.message)}</p>
          <p>Best,<br>Mackenzie Paris<br>Paris Legal Support</p>
        `,
      });
    } catch (err) {
      console.error('Contact form email send failed', err.message);
    }
  } else {
    console.error('SMTP env vars missing (SMTP_HOST/SMTP_PORT/SMTP_USER/SMTP_PASS); skipping email send');
  }

  // Best-effort logging to Supabase; does not block a successful response.
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (url && key) {
    try {
      const supabase = createClient(url, key, { auth: { persistSession: false } });
      const { error } = await supabase.from('inquiries').insert(row);
      if (error) console.error('Supabase insert failed', error.message);
    } catch (err) {
      console.error('Supabase insert threw', err.message);
    }
  }

  if (!emailSent) {
    return Response.json({ error: 'Could not send your message right now. Please email directly.' }, { status: 500 });
  }
  return Response.json({ ok: true });
}
