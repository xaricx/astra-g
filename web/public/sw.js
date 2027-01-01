// Made by scripts/build-sw.mjs. Don't edit by hand.
const VERSION = 'astra-g-a6f77e9e1f60';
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
// After an update, a title screen that opened from the older copy is reloaded, so nobody is left looking at yesterday's version. A game in progress is left alone.
addEventListener('activate', e => e.waitUntil((async () => {
  const old = (await caches.keys()).filter(k => k.startsWith('astra-g-') && k !== VERSION); await Promise.all(old.map(k => caches.delete(k))); await clients.claim();
  if (old.length) for (const c of await clients.matchAll({ type: 'window' })) if (!/\/game\/(index\.html)?$/.test(new URL(c.url).pathname)) c.navigate(c.url).catch(() => { });
})()));
addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || u.search === '?fresh') return;   // ?fresh asks the server itself whether there is a newer build
  const key = u.pathname.replace(/index\.html$/, '');
  e.respondWith(caches.open(VERSION).then(c => c.match(key)).then(r => r || fetch(e.request)));
});
