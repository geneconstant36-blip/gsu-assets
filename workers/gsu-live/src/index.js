// GSU LIVE v1.2.0 (Dec 23 2026: adds the IndexNow notice, every ten minutes, for the reading site; 1.1.0 added /hit, the nameless micro tally; rooms and bell unchanged) - Global Sovereign University
// Room: two learners, one rope. Bell: the learner's own reminder. Free plan. No names, no chat, no accounts.
import { DurableObject } from 'cloudflare:workers';

const ORIGINS = ['https://read.globalsovereignuniversity.org', 'https://www.globalsovereignuniversity.org', 'https://globalsovereignuniversity.org'];
const LETTERS = 'BCDFGHJKMPQRTVWXY'; // no vowels, so a code never spells a word
const WIN = 10;                      // steps from the middle to a win
const okOrigin = (o) => ORIGINS.includes(o) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(o || '');
const cors = (req) => { const o = req.headers.get('Origin') || ''; return { 'Access-Control-Allow-Origin': okOrigin(o) ? o : ORIGINS[0], 'Access-Control-Allow-Methods': 'GET, POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', 'Cache-Control': 'no-store', 'Vary': 'Origin' }; };
const json = (req, body, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...cors(req), 'Content-Type': 'application/json' } });

/* ---------- THE MICRO TALLY: what happened on a page, never who did it ---------- */
const WORDS = ['view', 'real', 'try', 'half', 'end', 'stay', 'back', 'print', 'buy', 'finish', 'nothing', 'friend', 'broken'];
const DAY = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Los_Angeles', year: 'numeric', month: '2-digit', day: '2-digit' });
const hits = new Map(); // flood guard: in memory for one minute, never saved
function flooded(ip) { const t = Date.now(); let r = hits.get(ip); if (!r || t - r.t > 60e3) { if (hits.size > 5000) hits.clear(); r = { t, n: 0 }; hits.set(ip, r); } return ++r.n > 60; }
async function tally(req, env) {
  const o = req.headers.get('Origin');
  if (req.method !== 'POST' || !okOrigin(o)) return json(req, { error: 'not allowed' }, 403);
  if (!env.DB) return json(req, { error: 'no table' }, 503);
  if (flooded(req.headers.get('CF-Connecting-IP') || 'x')) return json(req, { error: 'slow down' }, 429);
  let b; try { const t = await req.text(); if (t.length > 3000) throw 0; b = JSON.parse(t); } catch (e) { return json(req, { error: 'bad json' }, 400); }
  let page = String(b.p || '/').split(/[?#]/)[0].toLowerCase().replace(/[^a-z0-9/_.-]/g, '').replace(/\/+$/, '').slice(0, 120) || '/';
  if (page[0] !== '/') page = '/' + page;
  page = (o === ORIGINS[0] ? 'read' : /localhost|127\.0/.test(o) ? 'test' : 'www') + page;
  const ev = (Array.isArray(b.e) ? b.e : []).slice(0, 12).filter((x) => Array.isArray(x) && WORDS.includes(x[0]));
  if (!ev.length) return json(req, { error: 'nothing to count' }, 400);
  const day = DAY.format(new Date()), q = env.DB.prepare('INSERT INTO micro (day, page, what, detail, n) VALUES (?, ?, ?, ?, 1) ON CONFLICT(day, page, what, detail) DO UPDATE SET n = n + 1');
  try { await env.DB.batch(ev.map((x) => q.bind(day, page, x[0], String(x[1] || '').toLowerCase().replace(/[^a-z0-9 ./_-]/g, ' ').trim().slice(0, 80)))); } catch (e) { return json(req, { error: 'table' }, 500); }
  return json(req, { ok: true });
}

/* ---------- INDEXNOW FOR THE READING SITE ----------
   Every ten minutes: read the sitemap, find pages whose date is new since last time, tell the search engines once. The main site has its own Worker (gsu-indexnow).
   Table indexnow(url, lastmod, sent): what was already told. Table indexnow_log(ts, pages, engine, status, tried): what the engines answered. */
const RHOST = 'read.globalsovereignuniversity.org', RKEY = 'e5dfb359e91bc5a9941d77ba7278cb7c'; // public by design: search engines read it at /<key>.txt
const ENGINES = ['https://www.bing.com/indexnow', 'https://api.indexnow.org/indexnow', 'https://yandex.com/indexnow', 'https://search.seznam.cz/indexnow', 'https://searchadvisor.naver.com/indexnow'];
async function tellSearch(env) {
  const r = await fetch(`https://${RHOST}/sitemap.xml?t=${Date.now()}`); if (!r.ok) return;
  const now = new Map(); for (const m of (await r.text()).matchAll(/<url>([\s\S]*?)<\/url>/g)) { const u = (m[1].match(/<loc>\s*([^<\s]+)/) || [])[1], d = (m[1].match(/<lastmod>\s*([^<\s]+)/) || [])[1] || ''; if (u && u.startsWith(`https://${RHOST}/`)) now.set(u, d); }
  if (!now.size) return;
  const had = new Map((await env.DB.prepare('SELECT url, lastmod FROM indexnow').all()).results.map((x) => [x.url, x.lastmod]));
  const put = env.DB.prepare('INSERT INTO indexnow (url, lastmod, sent) VALUES (?, ?, ?) ON CONFLICT(url) DO UPDATE SET lastmod=excluded.lastmod, sent=excluded.sent');
  if (!had.size) { // first run: pages older than Dec 20 2026 are noted, not sent (IndexNow asks for new and changed pages only)
    const old = [...now].filter(([, d]) => d < '2026-12-20'); for (let i = 0; i < old.length; i += 50) await env.DB.batch(old.slice(i, i + 50).map(([u, d]) => put.bind(u, d, '')));
    old.forEach(([u, d]) => had.set(u, d));
  }
  const fresh = [...now].filter(([u, d]) => had.get(u) !== d); if (!fresh.length) return;
  const list = fresh.slice(0, 500), tried = []; let won = '', status = 0;
  for (const ep of ENGINES) {
    try { const a = await fetch(ep, { method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' }, body: JSON.stringify({ host: RHOST, key: RKEY, keyLocation: `https://${RHOST}/${RKEY}.txt`, urlList: list.map((x) => x[0]) }) }); status = a.status; tried.push(new URL(ep).hostname + ' ' + status); if (status === 200 || status === 202) { won = new URL(ep).hostname; break; } }
    catch (e) { tried.push(new URL(ep).hostname + ' no answer'); }
  }
  const ts = new Date().toISOString();
  await env.DB.prepare('INSERT INTO indexnow_log (ts, pages, engine, status, tried) VALUES (?, ?, ?, ?, ?)').bind(ts, list.length, won, status, tried.join(', ')).run();
  if (won) for (let i = 0; i < list.length; i += 50) await env.DB.batch(list.slice(i, i + 50).map(([u, d]) => put.bind(u, d, ts)));
}

export default {
  async scheduled(ev, env, ctx) { ctx.waitUntil(tellSearch(env).catch((e) => console.log('indexnow', String(e)))); },
  async fetch(req, env) {
    const u = new URL(req.url), p = u.pathname;
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors(req) });
    if (p === '/' || p === '/health') return json(req, { ok: true, name: 'gsu-live', version: '1.2.0', tally: !!env.DB });
    if (p === '/hit') return tally(req, env);
    if (p === '/room/new' && req.method === 'POST') {
      for (let k = 0; k < 6; k++) {
        const b = crypto.getRandomValues(new Uint8Array(4)), code = [...b].map((x) => LETTERS[x % LETTERS.length]).join('');
        if (await env.ROOM.get(env.ROOM.idFromName(code)).claim()) return json(req, { code });
      }
      return json(req, { error: 'busy' }, 503);
    }
    const m = p.match(/^\/room\/([A-Z]{4})$/);
    if (m) {
      if (req.headers.get('Upgrade') !== 'websocket') return json(req, { error: 'websocket only' }, 426);
      if (!okOrigin(req.headers.get('Origin'))) return json(req, { error: 'not allowed' }, 403);
      return env.ROOM.get(env.ROOM.idFromName(m[1])).fetch(req);
    }
    if (p.startsWith('/bell/')) {
      const bell = env.BELL.get(env.BELL.idFromName('bell'));
      if (p === '/bell/key') return json(req, { key: await bell.publicKey() });
      if (req.method !== 'POST' || !okOrigin(req.headers.get('Origin'))) return json(req, { error: 'not allowed' }, 403);
      let b; try { b = JSON.parse((await req.text()).slice(0, 3000)); } catch (e) { return json(req, { error: 'bad json' }, 400); }
      const r = await bell.act(p.slice(6), b);
      return json(req, r, r.error ? 400 : 200);
    }
    return json(req, { error: 'not found' }, 404);
  },
};

/* ---------- THE LONG ROPE: one room, two seats ---------- */
export class Room extends DurableObject {
  constructor(ctx, env) { super(ctx, env); ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping', 'pong')); }
  async claim() {
    if (await this.ctx.storage.get('g')) return false;
    await this.ctx.storage.put('g', { pos: 0, on: false, round: 0, wins: [0, 0], lv: 0, sub: 'math' });
    await this.ctx.storage.setAlarm(Date.now() + 30 * 60e3);
    return true;
  }
  async fetch() {
    const g = await this.ctx.storage.get('g');
    const pair = new WebSocketPair(), [client, server] = Object.values(pair);
    const live = this.ctx.getWebSockets(), used = live.map((w) => w.deserializeAttachment().seat);
    const refuse = !g ? 'none' : live.length >= 2 ? 'full' : '';
    if (refuse) { server.accept(); server.send(JSON.stringify({ t: 'no', why: refuse })); server.close(4000, refuse); return new Response(null, { status: 101, webSocket: client }); }
    const seat = used.includes(0) ? 1 : 0;
    this.ctx.acceptWebSocket(server); server.serializeAttachment({ seat, last: 0 });
    server.send(JSON.stringify({ t: 'you', seat, lv: g.lv, sub: g.sub }));
    if (live.length === 1) { g.on = true; g.pos = 0; g.round++; await this.save(g); }
    this.state(g);
    return new Response(null, { status: 101, webSocket: client });
  }
  async save(g) { await this.ctx.storage.put('g', g); }
  state(g, x) { const w = this.ctx.getWebSockets(), m = JSON.stringify({ t: 's', pos: g.pos, on: g.on, round: g.round, wins: g.wins, lv: g.lv, sub: g.sub, here: w.length, ...x }); for (const s of w) try { s.send(m); } catch (e) {} }
  async webSocketMessage(ws, msg) {
    if (typeof msg !== 'string' || msg.length > 200) return;
    let m; try { m = JSON.parse(msg); } catch (e) { return; }
    const a = ws.deserializeAttachment(), g = await this.ctx.storage.get('g'), now = Date.now(); if (!g) return;
    if (m.t === 'set' && a.seat === 0 && !g.on) { g.lv = [0, 1, 2].includes(m.lv) ? m.lv : 0; g.sub = m.sub === 'words' ? 'words' : 'math'; await this.save(g); this.state(g); return; }
    if (m.t === 'a' && g.on) {
      if (now - a.last < 500) return; a.last = now; ws.serializeAttachment(a);          // no one can answer faster than twice a second
      const dir = a.seat === 0 ? -1 : 1;                                                 // seat 0 pulls left
      if (m.ok) g.pos += dir; else return this.state(g, { by: a.seat, ok: false });
      let win = null; if (Math.abs(g.pos) >= WIN) { win = a.seat; g.wins[win]++; g.on = false; }
      await this.save(g); this.state(g, { by: a.seat, ok: true, win });
    }
    if (m.t === 'again' && !g.on && this.ctx.getWebSockets().length === 2) { g.on = true; g.pos = 0; g.round++; await this.save(g); await this.ctx.storage.setAlarm(now + 30 * 60e3); this.state(g); }
  }
  async webSocketClose(ws) { try { ws.close(); } catch (e) {} await this.left(ws); }
  async webSocketError(ws) { await this.left(ws); }
  async left(ws) {
    const rest = this.ctx.getWebSockets().filter((w) => w !== ws), g = await this.ctx.storage.get('g'); if (!g) return;
    g.on = false; await this.save(g);
    const m = JSON.stringify({ t: 's', pos: g.pos, on: false, round: g.round, wins: g.wins, lv: g.lv, sub: g.sub, here: rest.length, gone: true });
    for (const s of rest) try { s.send(m); } catch (e) {}
    if (!rest.length) await this.ctx.storage.setAlarm(Date.now() + 5 * 60e3);
  }
  async alarm() {
    const w = this.ctx.getWebSockets(), g = await this.ctx.storage.get('g');
    if (w.length === 2 && g && g.on) { await this.ctx.storage.setAlarm(Date.now() + 30 * 60e3); return; }
    for (const s of w) try { s.close(4001, 'closed'); } catch (e) {}
    await this.ctx.storage.deleteAll();
  }
}

/* ---------- THE BELL: a reminder the learner asked for ---------- */
const HOSTS = /^(fcm\.googleapis\.com|updates\.push\.services\.mozilla\.com|([a-z0-9-]+\.)*push\.apple\.com|([a-z0-9-]+\.)*notify\.windows\.com)$/;
const b64 = (b) => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const enc = (s) => new TextEncoder().encode(s);
export class Bell extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env); this.sql = ctx.storage.sql;
    this.sql.exec('CREATE TABLE IF NOT EXISTS bell (ep TEXT PRIMARY KEY, hour INTEGER, days TEXT, tz TEXT, sent TEXT, done TEXT)');
  }
  async keys() {
    let k = await this.ctx.storage.get('vapid');
    if (!k) {
      const p = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
      k = { priv: await crypto.subtle.exportKey('jwk', p.privateKey), pub: b64(await crypto.subtle.exportKey('raw', p.publicKey)) };
      await this.ctx.storage.put('vapid', k);
    }
    return k;
  }
  async publicKey() { return (await this.keys()).pub; }
  local(tz, now = Date.now()) {
    const f = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', weekday: 'short', hourCycle: 'h23' }).formatToParts(now).map((x) => [x.type, x.value]));
    return { date: `${f.year}-${f.month}-${f.day}`, hour: +f.hour, dow: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(f.weekday) };
  }
  async act(what, b) {
    let ep; try { ep = new URL(String(b.ep || '')); } catch (e) { return { error: 'bad address' }; }
    if (ep.protocol !== 'https:' || !HOSTS.test(ep.hostname) || ep.href.length > 1500) return { error: 'bad address' };
    ep = ep.href;
    if (what === 'off') { this.sql.exec('DELETE FROM bell WHERE ep=?', ep); return { ok: true, on: false }; }
    if (what === 'done') { const r = [...this.sql.exec('SELECT tz FROM bell WHERE ep=?', ep)][0]; if (r) this.sql.exec('UPDATE bell SET done=? WHERE ep=?', this.local(r.tz).date, ep); return { ok: true, on: !!r }; }
    if (what === 'on') {
      const hour = Math.floor(+b.hour), days = [...new Set((Array.isArray(b.days) ? b.days : []).map(Number).filter((d) => d >= 0 && d <= 6))].sort().join(''), tz = String(b.tz || '');
      try { this.local(tz); } catch (e) { return { error: 'bad time zone' }; }
      if (!(hour >= 6 && hour <= 21) || !days) return { error: 'pick an hour from 6 am to 9 pm and at least one day' };
      if ([...this.sql.exec('SELECT COUNT(*) n FROM bell')][0].n >= 20000) return { error: 'full' };
      this.sql.exec('INSERT INTO bell (ep,hour,days,tz,sent,done) VALUES (?,?,?,?,?,?) ON CONFLICT(ep) DO UPDATE SET hour=excluded.hour, days=excluded.days, tz=excluded.tz', ep, hour, days, tz, '', '');
      if (!(await this.ctx.storage.getAlarm())) await this.next();
      return { ok: true, on: true };
    }
    return { error: 'unknown' };
  }
  async next(soon) { const q = 15 * 60e3; await this.ctx.storage.setAlarm(soon ? Date.now() + 2000 : Math.floor(Date.now() / q) * q + q); }
  due(now = Date.now()) {
    const out = [], memo = {};
    for (const r of this.sql.exec('SELECT * FROM bell')) { const l = memo[r.tz] || (memo[r.tz] = this.local(r.tz, now)); if (l.hour === r.hour && r.days.includes(String(l.dow)) && r.sent !== l.date && r.done !== l.date) out.push([r.ep, l.date]); }
    return out;
  }
  async alarm() {
    const all = this.due(), some = all.slice(0, 40);        // the free plan allows 50 outside calls at a time
    for (const [ep, date] of some) {
      this.sql.exec('UPDATE bell SET sent=? WHERE ep=?', date, ep);
      try { const r = await fetch(ep, { method: 'POST', headers: { TTL: '10800', Urgency: 'normal', Authorization: await this.auth(new URL(ep).origin) } }); if (r.status === 404 || r.status === 410) this.sql.exec('DELETE FROM bell WHERE ep=?', ep); } catch (e) {}
    }
    if ([...this.sql.exec('SELECT COUNT(*) n FROM bell')][0].n) await this.next(all.length > some.length);
  }
  async auth(aud) {
    const k = await this.keys(), key = await crypto.subtle.importKey('jwk', k.priv, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);
    const h = b64(enc('{"typ":"JWT","alg":"ES256"}')) + '.' + b64(enc(JSON.stringify({ aud, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: 'mailto:gene@globalsovereignuniversity.org' })));
    return `vapid t=${h}.${b64(await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, key, enc(h)))}, k=${k.pub}`;
  }
}
