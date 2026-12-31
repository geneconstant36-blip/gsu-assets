/* GSU OPEN MY BOOK APP - service worker v1.0.0 (Dec 30 2026). Cache omb-app-1.0.2 (Dec 30 2026): raised so installed apps pick up the new name, Read & Hear My Book. Scope: /open-my-book/ only.
   The Chancellor: "Yes, it must work without the internet. Buyers are used to Kindle downloads."
   It keeps on the device everything the app needs: the app page, the reader file /gsu-open-my-book.js, the icons, and the
   free chapter (The World Climb) with its cover. About 0.6 MB in all. Nothing about the reader is sent anywhere.
   - The app page: from the network when there is one (3 seconds at most), else the saved copy.
   - Everything else on the list: the saved copy first, refreshed in the background when online, so a fix to the reader
     arrives on the next opening. The free chapter is not refreshed each time (it is the largest file).
   - Anything not on the list (the site footer, other websites, a book's links) goes straight to the network, unsaved.
   - The book files a buyer opens are NOT here: the reader keeps them in IndexedDB on the device.
   Its cache names all start with "omb-app-", and it removes only its own old caches.
   To ship a change to this list, raise VERSION.
   TO TURN OFF: replace this file with the two lines in the comment at the bottom and push. */
const VERSION = 'omb-app-1.0.2';
const PAGE = '/open-my-book/';
const KEEP = [
  PAGE,
  '/open-my-book/manifest.webmanifest',
  '/open-my-book/icon-192.png',
  '/open-my-book/icon-512.png',
  '/open-my-book/icon-maskable-192.png',
  '/open-my-book/icon-maskable-512.png',
  '/open-my-book/apple-touch-icon.png',
  '/open-my-book/favicon-32.png',
  '/gsu-open-my-book.js',
  '/free/the-world-climb-cover.jpg',
  '/free/the-world-climb.epub'
];
const STILL = /\/free\/the-world-climb\.epub$/;

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(VERSION)
      .then((c) => c.addAll(KEEP.map((u) => new Request(u, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.indexOf('omb-app-') === 0 && k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function refresh(key) {
  return fetch(key, { cache: 'no-cache' }).then((res) => {
    if (res && res.ok && res.type === 'basic') return caches.open(VERSION).then((c) => c.put(key, res.clone())).then(() => res);
    return res;
  });
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    if (url.pathname !== PAGE && url.pathname !== PAGE + 'index.html') return;
    const net = refresh(PAGE);
    const late = new Promise((r) => setTimeout(r, 3000));
    e.respondWith(
      Promise.race([net.then((res) => (res && res.ok ? res : Promise.reject(res))), late.then(() => Promise.reject('slow'))])
        .catch(() => caches.match(PAGE).then((hit) => hit || net))
    );
    e.waitUntil(net.catch(() => {}));
    return;
  }

  const path = url.pathname;
  if (KEEP.indexOf(path) < 0) return;
  e.respondWith(
    caches.match(path).then((hit) => {
      if (hit) {
        if (!STILL.test(path)) e.waitUntil(refresh(path).catch(() => {}));
        return hit;
      }
      return refresh(path);
    })
  );
});

/* TO TURN OFF THE APP'S OFFLINE COPY, replace everything in this file with:
   self.addEventListener('install',()=>self.skipWaiting());
   self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.indexOf('omb-app-')===0).map(x=>caches.delete(x)))).then(()=>self.registration.unregister())));
*/
