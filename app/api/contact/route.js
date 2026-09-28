import { createClient } from '@supabase/supabase-js';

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
    service: clean(body.service, 60) || null,
    message: clean(body.message, 4000),
  };
  if (!row.name || !row.message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(row.email)) {
    return Response.json({ error: 'Please complete all required fields with a valid email.' }, { status: 400 });
  }

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    console.error('Supabase env vars missing');
    return Response.json({ error: 'Form is not configured yet. Please email directly.' }, { status: 500 });
  }

  const supabase = createClient(url, key, { auth: { persistSession: false } });
  const { error } = await supabase.from('inquiries').insert(row);
  if (error) {
    console.error('Supabase insert failed', error.message);
    return Response.json({ error: 'Could not save your message. Please email directly.' }, { status: 500 });
  }
  return Response.json({ ok: true });
}
