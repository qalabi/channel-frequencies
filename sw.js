/* عمل أوفلاين لتردد: الصفحات والبيانات بتتخزن بعد أول زيارة، فتشتغل قدام الطبق
   أو في مكان مقطوع فيه النت. البيانات (JSON) بتيجي من الشبكة الأول وترجع للكاش
   لو الشبكة وقعت، والصفحات بتيجي من الكاش فورًا وبتتحدث في الخلفية. */
const CACHE = 'freq-v66';
const CORE = [
  './', './index.html', './en.html', './en/', './dish.html',
  './nilesat-7w.html', './badr-26e.html', './hotbird-13e.html', './turksat-42e.html', './eutelsat-8w.html',
  './guide.html', './alerts.html', './changes.html', './manifest.webmanifest',
  './freqs.json', './watch.js', './nitaq-cloud.js', './cf-i18n.js', './cf-lang.js',
  './brand/mark-96.png', './brand/favicon-32.png', './brand/favicon-16.png',
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => Promise.all(CORE.map((u) => c.add(new Request(u, { cache: 'reload' })).catch(() => null))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const u = new URL(req.url);
  if (u.origin !== location.origin) return;

  /* بيانات: الشبكة الأول، والكاش لو النت وقع */
  if (/\.json$/i.test(u.pathname)) {
    e.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
          return res;
        })
        .catch(() => caches.match(req).then((hit) => hit || new Response('{}', { headers: { 'Content-Type': 'application/json' } })))
    );
    return;
  }

  /* صفحات وملفات: الكاش فورًا مع تحديث في الخلفية */
  e.respondWith(
    caches.match(req).then((hit) => {
      const net = fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => hit);
      return hit || net;
    })
  );
});
