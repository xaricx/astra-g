// Made by scripts/build-sw.mjs. Don't edit by hand.
const VERSION = 'astra-g-63a366f0ed89';
const FILES = [
 "./",
 "./game/",
 "game/art.js",
 "game/boot.js",
 "game/corps.js",
 "game/faces.js",
 "game/fleets.js",
 "game/fluffle.js",
 "game/fonts/chakra-petch-latin-500-normal.woff2",
 "game/fonts/chakra-petch-latin-600-normal.woff2",
 "game/fonts/chakra-petch-latin-700-normal.woff2",
 "game/fonts/fonts.css",
 "game/gates.js",
 "game/gl.js",
 "game/icons.js",
 "game/icons/icon-180.png",
 "game/icons/icon-192.png",
 "game/icons/icon-512.png",
 "game/icons/icon.svg",
 "game/icons/maskable-512.png",
 "game/keys.js",
 "game/logos.js",
 "game/main.js",
 "game/missions.js",
 "game/models.js",
 "game/platform.js",
 "game/ports.js",
 "game/rules.js",
 "game/scenes.js",
 "game/sky.js",
 "game/sound.js",
 "game/sprites.js",
 "game/stats.js",
 "game/story.js",
 "game/tales.js",
 "game/trade.js",
 "game/version.js",
 "game/worlds.js",
 "manifest.webmanifest",
 "splash.css",
 "splash.js"
];
addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => skipWaiting())));
// A page keeps the files of the version it started with, even if an update arrives while it is loading, so old and new never mix.
// Each page says when it's running; older copies are cleared away then. A title screen from an older copy is reloaded. A game in progress is left alone, and offers to reload.
const mine = new Set(), older = async () => (await caches.keys()).filter(k => k.startsWith('astra-g-') && k !== VERSION), tidy = async () => Promise.all((await older()).map(k => caches.delete(k)));
addEventListener('message', e => { if (e.data && e.data.running && VERSION.startsWith('astra-g-' + e.data.running)) e.waitUntil(tidy()); });
addEventListener('activate', e => e.waitUntil((async () => {
  await clients.claim(); if ((await older()).length) for (const c of await clients.matchAll({ type: 'window' })) if (!/\/game\/(index\.html)?$/.test(new URL(c.url).pathname)) c.navigate(c.url).catch(() => { });
})()));
const from = async (key, e) => {
  if (e.request.mode === 'navigate') { if (e.resultingClientId) mine.add(e.resultingClientId); else await tidy(); }
  else if (!mine.has(e.clientId)) for (const k of await older()) { const r = await (await caches.open(k)).match(key); if (r) return r; }
  return (await (await caches.open(VERSION)).match(key)) || fetch(e.request);
};
addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || u.search.startsWith('?fresh')) return;   // ?fresh asks the server itself whether there is a newer build
  e.respondWith(from(u.pathname.replace(/index\.html$/, ''), e));
});
