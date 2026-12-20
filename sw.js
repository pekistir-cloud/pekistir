/* Sınav Sayacı – service worker
 * 1) İnternetsiz çalışma: site dosyaları ilk açılışta saklanır, bağlantı yokken buradan açılır.
 * 2) Bildirimler: Android Chrome gibi tarayıcılarda bildirim göstermek için gereklidir.
 * index.html ile aynı klasörde durmalıdır. Siteyi güncellediğinizde SURUM değerini artırın. */
const SURUM = 'sinav-sayaci-v4';
const DOSYALAR = ['./', 'index.html', 'style.css', 'app.js', 'manifest.json', 'icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(SURUM).then(c => Promise.all(DOSYALAR.map(f => c.add(f).catch(() => null)))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== SURUM).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || !req.url.startsWith('http')) return;
  const url = new URL(req.url);
  // Sayfanın kendisi: önce internet (güncel sürüm), yoksa saklanan kopya
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(res => { const copy = res.clone(); caches.open(SURUM).then(c => c.put('index.html', copy)); return res; })
      .catch(() => caches.match('index.html').then(r => r || caches.match('./'))));
    return;
  }
  // Yazı tipleri ve simgeler (Google Fonts, Font Awesome): önce saklanan kopya
  if (url.origin !== location.origin) {
    if (!/fonts\.(googleapis|gstatic)\.com|cdnjs\.cloudflare\.com/.test(url.host)) return;
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => { const copy = res.clone(); caches.open(SURUM).then(c => c.put(req, copy)); return res; })));
    return;
  }
  // Sitenin kendi dosyaları: saklanan kopyayı hemen ver, arkada güncelle
  e.respondWith(caches.open(SURUM).then(c => c.match(req).then(hit => {
    const net = fetch(req).then(res => { if (res.ok) c.put(req, res.clone()); return res; }).catch(() => hit);
    return hit || net;
  })));
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type: 'window', includeUncontrolled: true}).then(list => {
    for (const c of list) if ('focus' in c) return c.focus();
    return self.clients.openWindow('./');
  }));
});
