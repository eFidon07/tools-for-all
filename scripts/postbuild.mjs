// Runs after every build: writes dist/sw.js, which keeps a copy of the site on the visitor's device for offline use.
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const dist = new URL('../dist/', import.meta.url);
const files = readdirSync(dist, { recursive: true, withFileTypes: true })
  .filter((f) => f.isFile())
  .map((f) => `${f.parentPath}/${f.name}`.replace(/\\/g, '/').split('/dist/').pop().replace(/^\/+/, ''));

const pages = files.filter((f) => /^(guides\/)?[^/_]+\.html$/.test(f)).map((f) => (f === 'index.html' ? '/' : `/${f.replace(/\.html$/, '')}`)).filter((p) => p !== '/404');
// The font comes in several alphabets. Keep the two the site itself uses.
const assets = files.filter((f) => /^_next\/static\/.*\.(js|css)$/.test(f) || /plus-jakarta-sans-latin(-ext)?-wght-normal.*\.woff2$/.test(f)).map((f) => `/${f}`);
const hash = createHash('sha256');
for (const f of files.sort()) if (f !== 'sw.js') hash.update(f).update(readFileSync(new URL(encodeURI(f), dist)));

writeFileSync(new URL('sw.js', dist), `const CACHE = 'site-${hash.digest('hex').slice(0, 12)}';
const FILES = ${JSON.stringify([...pages, ...assets])};
self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => Promise.allSettled(FILES.map((f) => c.add(f)))));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith('site-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  // Files under _next/static never change, so the saved copy is always right.
  if (url.pathname.startsWith('/_next/static/')) {
    e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request)));
  } else if (e.request.mode === 'navigate') {
    // Pages come from the network when there is one, so corrections reach people at once.
    e.respondWith(fetch(e.request).catch(() => caches.match(url.pathname.replace(/(.)\\/$/, '$1'), { ignoreSearch: true }).then((hit) => hit || caches.match('/')).then((hit) => hit || Response.error())));
  }
});
`);
console.log(`Offline copy: ${pages.length} pages, ${assets.length} files`);
