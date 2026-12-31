// Changes the version number everywhere at once:  node scripts/set-version.mjs 0.2.0
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
const v = process.argv[2]; if (!/^\d+\.\d+\.\d+$/.test(v || '')) { console.error('Usage: node scripts/set-version.mjs 0.2.0'); process.exit(1); }
process.chdir(new URL('..', import.meta.url).pathname.replace(/^\/(\w:)/, '$1'));
const edit = (f, ...pairs) => { let s = readFileSync(f, 'utf8'); for (const [a, b] of pairs) { if (!a.test(s)) throw new Error(`${f}: couldn't find ${a}`); s = s.replace(a, b); } writeFileSync(f, s); };
const code = +readFileSync('android/app/build.gradle', 'utf8').match(/versionCode (\d+)/)[1] + 1;
edit('android/app/build.gradle', [/versionCode \d+/, `versionCode ${code}`], [/versionName '[^']+'/, `versionName '${v}'`]);
edit('web/public/game/version.js', [/VERSION = '[^']+'/, `VERSION = '${v}'`]);
edit('desktop/package.json', [/"version": "[^"]+"/, `"version": "${v}"`]);
edit('desktop/package-lock.json', [/"version": "[^"]+"/, `"version": "${v}"`], [/("": \{\s*"name": "[^"]+",\s*"version": )"[^"]+"/, `$1"${v}"`]);
const log = `fastlane/metadata/android/en-US/changelogs/${code}.txt`; if (!existsSync(log)) writeFileSync(log, 'What changed, in a sentence or two.\n');
console.log(`Version ${v}, Android build ${code}. Now run node scripts/build-sw.mjs, then fill in CHANGELOG.md and ${log}.`);
