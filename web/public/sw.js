// Made by scripts/build-sw.mjs. Don't edit by hand.
const VERSION = 'astra-g-5b9f33c535c2';
const FILES = [
 "./",
 "./game/",
 "game/boot.js",
 "game/corps.js",
 "game/faces.js",
 "game/fleets.js",
 "game/fonts/chakra-petch-latin-500-normal.woff2",
 "game/fonts/chakra-petch-latin-600-normal.woff2",
 "game/fonts/chakra-petch-latin-700-normal.woff2",
 "game/fonts/fonts.css",
 "game/gates.js",
 "game/gl.js",
 "game/globe.js",
 "game/icons.js",
 "game/icons/icon-180.png",
 "game/icons/icon-192.png",
 "game/icons/icon-512.png",
 "game/icons/icon.svg",
 "game/icons/maskable-512.png",
 "game/logos.js",
 "game/main.js",
 "game/missions.js",
 "game/models.js",
 "game/platform.js",
 "game/ports.js",
 "game/rules.js",
 "game/sprites.js",
 "game/stats.js",
 "game/trade.js",
 "game/worlds.js",
 "manifest.webmanifest",
 "splash.css",
 "splash.js"
];
addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => skipWaiting())));
addEventListener('activate', e => e.waitUntil(caches.keys().then(L => Promise.all(L.filter(k => k.startsWith('astra-g-') && k !== VERSION).map(k => caches.delete(k)))).then(() => clients.claim())));
addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const key = u.pathname.replace(/index\.html$/, '');
  e.respondWith(caches.open(VERSION).then(c => c.match(key)).then(r => r || fetch(e.request)));
});
