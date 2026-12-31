/* GSU OFFLINE v1.0.0 (Dec 11 2026) - service worker for read.globalsovereignuniversity.org
   The Chancellor approved "Offline GSU": a learner opens a page once, and it keeps working
   with no signal. Pages always load fresh from the network when there is one; the saved
   copy is used only when the network fails.
   - Web pages: network first, saved copy if offline, else offline.html.
   - Scripts, styles, pictures, fonts on this site: saved copy first, refreshed in the background.
   - Never saved: video, audio, zip, pdf, other websites, anything that is not a plain GET.
   - At most 250 saved items; the oldest are dropped first.
   Dec 30 2026: on activate it removes only its own old caches (names starting gsu-offline-), so the Open My Book app's
   offline copy (caches omb-app-*, kept by /open-my-book/sw.js) is never wiped by this file. VERSION unchanged on purpose.
   TO TURN OFF: replace this file with the two lines in the comment at the bottom and push. */
const VERSION = 'gsu-offline-1.0.0';
const CORE = ['/offline.html', '/return-bar.js', '/img/ouroboros-ring.jpg'];
const MAX_ITEMS = 250;
const SKIP = /\.(mp4|webm|mp3|wav|m4a|zip|pdf)(\?|$)/i;

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.indexOf('gsu-offline-') === 0 && k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

async function trim(cache) {
  const keys = await cache.keys();
  for (let i = 0; i < keys.length - MAX_ITEMS; i++) await cache.delete(keys[i]);
}

async function save(req, res) {
  if (!res || !res.ok || res.type !== 'basic') return;
  const cache = await caches.open(VERSION);
  await cache.put(req, res);
  trim(cache);
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || SKIP.test(url.pathname)) return;

  const isPage = req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html');
  if (isPage) {
    e.respondWith(
      fetch(req)
        .then((res) => { e.waitUntil(save(req, res.clone())); return res; })
        .catch(async () => (await caches.match(req, { ignoreSearch: true })) || caches.match('/offline.html'))
    );
    return;
  }

  e.respondWith(
    caches.match(req).then((hit) => {
      const net = fetch(req).then((res) => { e.waitUntil(save(req, res.clone())); return res; }).catch(() => hit);
      return hit || net;
    })
  );
});

/* THE BELL (Dec 23 2026): the reminder a learner asked for on /my-week.html. The message carries no data; the words are here. */
self.addEventListener('push', (e) => {
  e.waitUntil(self.registration.showNotification('Your lamp is waiting', {
    body: 'Five minutes of learning lights today\'s lamp.', icon: '/img/gsu-icon-192.png', badge: '/img/gsu-icon-192.png', tag: 'gsu-bell', data: { url: '/my-week.html' }
  }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || '/my-week.html', self.location.origin).href;
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then((w) => { const o = w.find((c) => c.url.startsWith(url)); return o ? o.focus() : self.clients.openWindow(url); }));
});

/* TO TURN OFF OFFLINE GSU, replace everything in this file with:
   self.addEventListener('install',()=>self.skipWaiting());
   self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.map(x=>caches.delete(x)))).then(()=>self.registration.unregister())));
*/
