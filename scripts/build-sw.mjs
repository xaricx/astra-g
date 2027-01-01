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
// After an update, a title screen that opened from the older copy is reloaded, so nobody is left looking at yesterday's version. A game in progress is left alone.
addEventListener('activate', e => e.waitUntil((async () => {
  const old = (await caches.keys()).filter(k => k.startsWith('astra-g-') && k !== VERSION); await Promise.all(old.map(k => caches.delete(k))); await clients.claim();
  if (old.length) for (const c of await clients.matchAll({ type: 'window' })) if (!/\\/game\\/(index\\.html)?$/.test(new URL(c.url).pathname)) c.navigate(c.url).catch(() => { });
})()));
addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || u.search === '?fresh') return;   // ?fresh asks the server itself whether there is a newer build
  const key = u.pathname.replace(/index\\.html$/, '');
  e.respondWith(caches.open(VERSION).then(c => c.match(key)).then(r => r || fetch(e.request)));
});
`;
if (process.argv.includes('--check')) { let now = ''; try { now = readFileSync(root + 'sw.js', 'utf8').replaceAll('\r\n', '\n'); } catch { } if (now !== out || readFileSync(root + VER, 'utf8').replaceAll('\r\n', '\n') !== stamped) { console.error('web/public/sw.js or the build code is out of date. Run: node scripts/build-sw.mjs'); process.exit(1); } console.log('sw.js is up to date'); }
else { writeFileSync(root + VER, stamped); writeFileSync(root + 'sw.js', out); console.log(`sw.js covers ${files.length} files`); }
