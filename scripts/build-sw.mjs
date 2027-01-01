// Writes web/public/sw.js, which keeps the whole game on the device for offline play. Run it after changing anything in web/public:
//   node scripts/build-sw.mjs          writes the file
//   node scripts/build-sw.mjs --check  fails if the file is out of date (used by the automatic checks)
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../web/public/', import.meta.url)), TEXT = /\.(js|css|html|svg|webmanifest)$/;
const files = readdirSync(root, { recursive: true, withFileTypes: true }).filter(f => f.isFile() && f.name[0] !== '.').map(f => `${f.parentPath}/${f.name}`.replaceAll('\\', '/').slice(root.replaceAll('\\', '/').length).replace(/^\//, '')).filter(f => f !== 'sw.js' && f !== 'cover.jpg').sort();
// The build code in the corner of the screen comes from the files themselves, leaving out the code.
const VER = 'game/version.js', bare = s => s.replace(/BUILD = '[^']*'/, "BUILD = ''"), text = f => { const s = readFileSync(root + f, 'utf8').replaceAll('\r\n', '\n'); return f === VER ? bare(s) : s; };
const hash = createHash('sha256'); for (const f of files) hash.update(f).update(TEXT.test(f) ? text(f) : readFileSync(root + f));
const code = hash.digest('hex'), stamped = bare(readFileSync(root + VER, 'utf8').replaceAll('\r\n', '\n')).replace("BUILD = ''", `BUILD = '${code.slice(0, 6)}'`);
const out = `// Made by scripts/build-sw.mjs. Don't edit by hand.
const VERSION = 'astra-g-${code.slice(0, 12)}';
const FILES = ${JSON.stringify(['./', './game/', ...files.filter(f => !f.endsWith('index.html'))], null, 1)};
addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => skipWaiting())));
// A page keeps the files of the version it started with, even if an update arrives while it is loading, so old and new never mix.
// Each page says when it's running; older copies are cleared away then. A title screen from an older copy is reloaded. A game in progress is left alone, and offers to reload.
const mine = new Set(), older = async () => (await caches.keys()).filter(k => k.startsWith('astra-g-') && k !== VERSION), tidy = async () => Promise.all((await older()).map(k => caches.delete(k)));
addEventListener('message', e => { if (e.data && e.data.running && VERSION.startsWith('astra-g-' + e.data.running)) e.waitUntil(tidy()); });
addEventListener('activate', e => e.waitUntil((async () => {
  await clients.claim(); if ((await older()).length) for (const c of await clients.matchAll({ type: 'window' })) if (!/\\/game\\/(index\\.html)?$/.test(new URL(c.url).pathname)) c.navigate(c.url).catch(() => { });
})()));
const from = async (key, e) => {
  if (e.request.mode === 'navigate') { if (e.resultingClientId) mine.add(e.resultingClientId); else await tidy(); }
  else if (!mine.has(e.clientId)) for (const k of await older()) { const r = await (await caches.open(k)).match(key); if (r) return r; }
  return (await (await caches.open(VERSION)).match(key)) || fetch(e.request);
};
addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || u.search.startsWith('?fresh')) return;   // ?fresh asks the server itself whether there is a newer build
  e.respondWith(from(u.pathname.replace(/index\\.html$/, ''), e));
});
`;
if (process.argv.includes('--check')) { let now = ''; try { now = readFileSync(root + 'sw.js', 'utf8').replaceAll('\r\n', '\n'); } catch { } if (now !== out || readFileSync(root + VER, 'utf8').replaceAll('\r\n', '\n') !== stamped) { console.error('web/public/sw.js or the build code is out of date. Run: node scripts/build-sw.mjs'); process.exit(1); } console.log('sw.js is up to date'); }
else { writeFileSync(root + VER, stamped); writeFileSync(root + 'sw.js', out); console.log(`sw.js covers ${files.length} files`); }
