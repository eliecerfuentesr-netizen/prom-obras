// Guarda la aplicación en el teléfono para que abra sin internet.
const V = 'prom-asistencia-10';
const BASE = ['./', 'index.html', 'inicio.js', 'manifest.webmanifest', 'icono-192.png', 'icono-512.png', 'icono-512-recorte.png', 'icono-180.png', 'xlsx.full.min.js', 'docx.iife.js', 'pdf.min.js', 'pdf.worker.min.js', 'barlow-400.woff2', 'barlow-500.woff2', 'barlow-600.woff2', 'barlow-semi-600.woff2'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(BASE.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k !== V && k !== 'prom-extra').map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET') return;
  if (u.origin === location.origin) { e.respondWith(caches.open(V).then(c => c.match(r.mode === 'navigate' ? 'index.html' : r, { ignoreSearch: true })).then(x => x || fetch(r))); return }
  if (u.hostname === 'cdn.jsdelivr.net') e.respondWith(caches.open('prom-extra').then(c => c.match(r).then(x => x || fetch(r).then(y => { if (y.ok) c.put(r, y.clone()); return y }))));
});
self.addEventListener('notificationclick', e => { e.notification.close(); e.waitUntil(self.clients.matchAll({ type: 'window' }).then(l => l[0] ? l[0].focus() : self.clients.openWindow('./'))) });
