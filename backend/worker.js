/**
 * eldemashki-api — باك إند صغير على Cloudflare Worker + KV
 * قراءة عامة للمنيو والإعدادات، دخول أدمن، حفظ التعديلات، واستقبال الطلبات.
 * الكود نفسه بيشتغل لأي مطعم تاني (رشّة ملح) بتغيير اسم الـ KV والصلاحيات بس.
 */

const JSONH = { 'content-type': 'application/json; charset=utf-8' };

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    const origin = req.headers.get('Origin') || '';
    /* ALLOWED_ORIGIN ممكن تكون أكتر من أوريجين مفصولين بفاصلة */
    const list = String(env.ALLOWED_ORIGIN || '*').split(',').map((x) => x.trim()).filter(Boolean);
    const allow = list.includes('*') ? '*' : (list.includes(origin) ? origin : list[0] || '*');
    const cors = {
      'access-control-allow-origin': allow,
      'access-control-allow-methods': 'GET,POST,PUT,PATCH,DELETE,OPTIONS',
      'access-control-allow-headers': 'content-type,authorization',
      'access-control-max-age': '86400',
      vary: 'Origin',
    };
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });

    const path = url.pathname.replace(/\/+$/, '') || '/';
    try {
      const res = await route(req, env, path, url, cors, origin);
      return res;
    } catch (err) {
      return json({ error: 'server', detail: String(err && err.message || err) }, 500, cors);
    }
  },
};

function json(data, status, cors, extra = {}) {
  return new Response(JSON.stringify(data), { status, headers: { ...JSONH, ...cors, 'cache-control': 'no-store', ...extra } });
}

async function route(req, env, path, url, cors, origin) {
  const kv = env.ED_DATA;

  // ---------- قراءة عامة ----------
  if (req.method === 'GET' && path === '/api/bootstrap') {
    const [settings, menu, version] = await Promise.all([
      kv.get('settings', 'json'),
      kv.get('menu', 'json'),
      kv.get('version'),
    ]);
    return json({ settings, menu, version: version || '0' }, 200, cors, { 'cache-control': 'public, max-age=20' });
  }

  if (req.method === 'GET' && path.startsWith('/api/img/')) {
    const key = 'img:' + path.slice('/api/img/'.length);
    const meta = await kv.get(key, 'json');
    if (!meta) return new Response('not found', { status: 404, headers: cors });
    const bin = Uint8Array.from(atob(meta.data), (c) => c.charCodeAt(0));
    return new Response(bin, { status: 200, headers: { ...cors, 'content-type': meta.type || 'image/jpeg', 'cache-control': 'public, max-age=31536000, immutable' } });
  }

  // ---------- دخول الأدمن ----------
  if (req.method === 'POST' && path === '/api/login') {
    const body = await readJson(req);
    const user = String(body.user || '').trim();
    const hash = String(body.hash || '').toLowerCase();
    const okUser = user === (env.ADMIN_USER || 'admin');
    const okPass = timingSafeEqual(hash, String(env.ADMIN_PASS_HASH || '').toLowerCase());
    if (!okUser || !okPass) {
      await new Promise((r) => setTimeout(r, 400));
      return json({ error: 'bad-credentials' }, 401, cors);
    }
    const exp = Date.now() + 12 * 3600 * 1000;
    const token = await sign({ u: user, exp }, env.SESSION_SECRET);
    return json({ token, exp }, 200, cors);
  }

  // ---------- طلب جديد من زائر (عام) ----------
  if (req.method === 'POST' && path === '/api/orders') {
    const body = await readJson(req);
    if (!body || !Array.isArray(body.lines) || !body.lines.length) return json({ error: 'empty-order' }, 400, cors);
    if (body.lines.length > 60) return json({ error: 'too-many-lines' }, 400, cors);
    return await createOrder(req, env, cors, body);
  }

  // ---------- من هنا وطالع لازم توكن ----------
  const auth = await checkAuth(req, env);
  if (!auth.ok) return json({ error: 'unauthorized' }, 401, cors);

  if (req.method === 'GET' && path === '/api/orders') {
    const ids = (await kv.get('orders:index', 'json')) || [];
    const orders = [];
    for (const id of ids.slice(0, 200)) {
      const o = await kv.get('order:' + id, 'json');
      if (o) orders.push(o);
    }
    return json({ orders }, 200, cors);
  }

  if (req.method === 'PATCH' && path.startsWith('/api/orders/')) {
    const id = path.slice('/api/orders/'.length);
    const o = await kv.get('order:' + id, 'json');
    if (!o) return json({ error: 'not-found' }, 404, cors);
    const body = await readJson(req);
    o.status = String(body.status || o.status);
    o.updatedAt = Date.now();
    await kv.put('order:' + id, JSON.stringify(o));
    return json({ ok: true, order: o }, 200, cors);
  }

  if (req.method === 'PUT' && path === '/api/settings') {
    const body = await readJson(req);
    await kv.put('settings', JSON.stringify(body));
    await bumpVersion(kv);
    return json({ ok: true }, 200, cors);
  }

  if (req.method === 'PUT' && path === '/api/menu') {
    const body = await readJson(req);
    await kv.put('menu', JSON.stringify(body));
    await bumpVersion(kv);
    return json({ ok: true }, 200, cors);
  }

  if (req.method === 'POST' && path === '/api/upload') {
    const body = await readJson(req);
    const dataUrl = String(body.dataUrl || '');
    const m = /^data:([^;]+);base64,(.+)$/.exec(dataUrl);
    if (!m) return json({ error: 'bad-image' }, 400, cors);
    const bytes = atob(m[2]).length;
    if (bytes > 1.5 * 1024 * 1024) return json({ error: 'too-big' }, 413, cors);
    const key = 'img:' + crypto.randomUUID();
    await kv.put(key, JSON.stringify({ type: m[1], data: m[2] }));
    return json({ url: `${url.origin}/api/img/${key.slice(4)}` }, 200, cors);
  }

  return json({ error: 'not-found', path }, 404, cors);
}

// ---------- طلبات جديدة (عامة) ----------
export async function createOrder(req, env, cors, bodyIn) {
  const body = bodyIn || (await readJson(req));
  const id = 'ED-' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).slice(2, 5).toUpperCase();
  const order = {
    id,
    createdAt: Date.now(),
    status: 'new',
    branch: String(body.branch || ''),
    customer: body.customer || {},
    lines: Array.isArray(body.lines) ? body.lines : [],
    note: String(body.note || ''),
    payment: String(body.payment || 'cash'),
    subtotal: Number(body.subtotal) || 0,
    deliveryFee: Number(body.deliveryFee) || 0,
    total: Number(body.total) || 0,
    channel: 'web',
  };
  const kv = env.ED_DATA;
  await kv.put('order:' + id, JSON.stringify(order));
  const ids = (await kv.get('orders:index', 'json')) || [];
  ids.unshift(id);
  await kv.put('orders:index', JSON.stringify(ids.slice(0, 500)));
  return json({ ok: true, order }, 200, cors);
}

async function bumpVersion(kv) {
  const v = Number((await kv.get('version')) || '0') + 1;
  await kv.put('version', String(v));
}

async function readJson(req) {
  try { return await req.json(); } catch { return {}; }
}

function timingSafeEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  let out = 0;
  for (let i = 0; i < a.length; i++) out |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return out === 0;
}

// ---------- توكن موقّع (HMAC-SHA256) ----------
const enc = new TextEncoder();
const b64u = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const unb64u = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));

async function hmacKey(secret) {
  return crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);
}

async function sign(payload, secret) {
  const body = b64u(enc.encode(JSON.stringify(payload)));
  const sig = b64u(await crypto.subtle.sign('HMAC', await hmacKey(secret), enc.encode(body)));
  return `${body}.${sig}`;
}

async function verify(token, secret) {
  const [body, sig] = String(token || '').split('.');
  if (!body || !sig) return null;
  const ok = await crypto.subtle.verify('HMAC', await hmacKey(secret), unb64u(sig), enc.encode(body));
  if (!ok) return null;
  try {
    const payload = JSON.parse(new TextDecoder().decode(unb64u(body)));
    if (!payload.exp || payload.exp < Date.now()) return null;
    return payload;
  } catch { return null; }
}

async function checkAuth(req, env) {
  const h = req.headers.get('authorization') || '';
  const token = h.startsWith('Bearer ') ? h.slice(7) : '';
  const payload = await verify(token, env.SESSION_SECRET);
  return { ok: !!payload, payload };
}
