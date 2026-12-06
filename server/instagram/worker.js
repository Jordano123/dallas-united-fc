const API = 'https://graph.instagram.com';
const FIELDS = 'id,caption,media_type,media_product_type,media_url,thumbnail_url,permalink,timestamp,like_count,comments_count,children{media_type,media_url,thumbnail_url}';
const DAY = 86400000;

const cors = (env, req) => {
  const allow = String(env.ALLOWED_ORIGINS || '*').split(',').map((s) => s.trim()).filter(Boolean);
  const origin = req.headers.get('Origin') || '';
  const ok = allow.includes('*') ? '*' : (allow.includes(origin) ? origin : allow[0] || '');
  return { 'Access-Control-Allow-Origin': ok, 'Access-Control-Allow-Methods': 'GET, OPTIONS', Vary: 'Origin' };
};

const json = (body, status, headers) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'public, max-age=300', ...headers } });

const seedOf = (env) => String(env.IG_TOKEN || '').slice(-16);

const getToken = async (env) => {
  const saved = await env.IG.get('token', 'json');
  if (saved && saved.value && (!env.IG_TOKEN || saved.seed === seedOf(env))) return saved;
  if (!env.IG_TOKEN) throw new Error('No Instagram token. Add the IG_TOKEN secret.');
  const fresh = { value: env.IG_TOKEN, at: Date.now(), seed: seedOf(env) };
  await env.IG.put('token', JSON.stringify(fresh));
  return fresh;
};

const refreshToken = async (env, force) => {
  const tok = await getToken(env);
  if (!force && Date.now() - tok.at < 7 * DAY) return tok;
  const r = await fetch(`${API}/refresh_access_token?grant_type=ig_refresh_token&access_token=${encodeURIComponent(tok.value)}`);
  const j = await r.json();
  if (!r.ok || !j.access_token) throw new Error(`Token refresh failed: ${JSON.stringify(j.error || j)}`);
  const next = { value: j.access_token, at: Date.now(), seed: tok.seed };
  await env.IG.put('token', JSON.stringify(next));
  return next;
};

const clean = (p) => {
  const first = p.media_type === 'CAROUSEL_ALBUM' && p.children && p.children.data && p.children.data[0] ? p.children.data[0] : null;
  const type = first ? (first.media_type === 'VIDEO' ? 'VIDEO' : 'IMAGE') : p.media_type;
  const src = first || p;
  const video = type === 'VIDEO' ? (src.media_url || '') : '';
  const image = type === 'VIDEO' ? (src.thumbnail_url || '') : (src.media_url || src.thumbnail_url || '');
  return {
    id: p.id,
    kind: p.media_type === 'CAROUSEL_ALBUM' ? 'carousel' : (p.media_product_type === 'REELS' ? 'reel' : (p.media_type === 'VIDEO' ? 'video' : 'image')),
    image,
    video,
    caption: p.caption || '',
    link: p.permalink || '',
    date: p.timestamp || '',
    likes: typeof p.like_count === 'number' ? p.like_count : null,
    comments: typeof p.comments_count === 'number' ? p.comments_count : null
  };
};

const pull = async (env) => {
  const tok = await refreshToken(env, false);
  const limit = Math.min(Number(env.POST_COUNT || 12), 30);
  const [meR, mediaR] = await Promise.all([
    fetch(`${API}/me?fields=username,name,profile_picture_url&access_token=${encodeURIComponent(tok.value)}`),
    fetch(`${API}/me/media?fields=${encodeURIComponent(FIELDS)}&limit=${limit}&access_token=${encodeURIComponent(tok.value)}`)
  ]);
  const me = await meR.json();
  const media = await mediaR.json();
  if (!mediaR.ok) throw new Error(`Instagram error: ${JSON.stringify(media.error || media)}`);
  const posts = (media.data || []).map(clean).filter((p) => p.image || p.video);
  const out = { username: me.username || '', name: me.name || '', avatar: me.profile_picture_url || '', updated: new Date().toISOString(), posts };
  await env.IG.put('feed', JSON.stringify(out));
  return out;
};

export default {
  async fetch(req, env) {
    const h = cors(env, req);
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: h });
    if (req.method !== 'GET') return json({ error: 'Method not allowed' }, 405, h);
    const url = new URL(req.url);
    if (url.pathname === '/refresh') {
      if (!env.ADMIN_KEY || url.searchParams.get('key') !== env.ADMIN_KEY) return json({ error: 'Not allowed' }, 403, h);
      try { return json(await pull(env), 200, { ...h, 'Cache-Control': 'no-store' }); } catch (e) { return json({ error: String(e.message || e) }, 500, h); }
    }
    let feed = await env.IG.get('feed', 'json');
    const stale = !feed || Date.now() - Date.parse(feed.updated || 0) > 2 * 3600000;
    if (stale) {
      try { feed = await pull(env); } catch (e) { if (!feed) return json({ error: String(e.message || e), posts: [] }, 503, h); }
    }
    return json(feed, 200, h);
  },
  async scheduled(event, env, ctx) {
    ctx.waitUntil(pull(env));
  }
};
