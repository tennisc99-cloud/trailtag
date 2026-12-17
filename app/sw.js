// Hält die App aktuell und startbar. Seiten und Einstellungen kommen immer zuerst frisch aus dem Netz,
// der Zwischenspeicher springt nur ohne Verbindung ein. Daten der Bibliothek werden hier nie gespeichert.
const V = 'trailtag-09a1b0a19f', SHELL = ["./", "config.js", "datenschutz.html", "geist.woff2", "icons/icon.svg", "icons/icon-192.png", "icons/people-go-places.png", "manifest.webmanifest", "boot.js?v=09a1b0a19f", "app.css?v=09a1b0a19f", "supabase.js?v=09a1b0a19f", "app.js?v=09a1b0a19f", "privacy.css?v=09a1b0a19f", "privacy.js?v=09a1b0a19f"];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('trailtag-') && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || !u.href.startsWith(self.registration.scope)) return;
  if (u.searchParams.has('v')) return e.respondWith(caches.match(r).then(m => m || fetch(r)));
  e.respondWith((async () => {
    try { return await fetch(r, { cache: 'no-cache', signal: AbortSignal.timeout(6000) }) }
    catch (x) { const m = await caches.match(r, { ignoreSearch: true }) || (r.mode === 'navigate' ? await caches.match('./') : null); if (m) return m; throw x }
  })());
});
