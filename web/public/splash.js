// The title screen. It draws with the game's own engine, so the planet and ships here are the ones you'll meet in play.
import { create, TILT } from './game/gl.js';
import { build, milky } from './game/sprites.js';
import { ship } from './game/fleets.js';
import { rng, planet } from './game/worlds.js';
import { VERSION, BUILD } from './game/version.js';

const $ = id => document.getElementById(id); $('v').textContent = `v${VERSION} ${BUILD}`; const body = document.body, still = matchMedia('(prefers-reduced-motion:reduce)').matches;
try { if (localStorage.getItem('star-routes-1')) { $('goT').textContent = 'Continue'; $('note').hidden = false; } } catch { }
if ('serviceWorker' in navigator && isSecureContext) navigator.serviceWorker.register('sw.js').catch(() => { }); if ('serviceWorker' in navigator && isSecureContext) navigator.serviceWorker.ready.then(r => r.active?.postMessage({ running: BUILD })).catch(() => { });

let R, atlas, FR, band, neb, world, VW, VH, leaving = 0, last = 0, clock = 0, U = 1;
const cT = Math.cos(TILT), sT = Math.sin(TILT), SUN = [-.62, -.42, .66], models = {};
// k class, f faction, x start, y height (0 is the middle, .5 the bottom edge), s size, v speed across the screen, a heading
const CONVOY = [
  { k: 'flagship', f: 0, x: .10, y: .165, s: 2.3, v: .0105, a: -.13 },
  { k: 'interceptor', f: 0, x: -.17, y: .06, s: 1.55, v: .0150, a: -.13 }, { k: 'interceptor', f: 0, x: -.26, y: .225, s: 1.55, v: .0150, a: -.13 },
  { k: 'freighter', f: 1, x: .62, y: .30, s: 1.25, v: .0080, a: -.10 }, { k: 'courier', f: 4, x: -.60, y: .115, s: 1.5, v: .0260, a: -.16 },
  { k: 'gunship', f: 2, x: -.52, y: .335, s: 1.35, v: .0120, a: -.12 }, { k: 'smuggler', f: 3, x: .40, y: .02, s: 1.05, v: .0210, a: -.16 }];

const boot = window.boot, beat = () => new Promise(f => setTimeout(f, 0)), shown = () => new Promise(f => { requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(f, 30))); setTimeout(f, 400); });   // let the title appear before the heavy work starts
async function setup() {
  await shown();
  R = await create($('sky'), (n, all) => boot?.step(.25 + .60 * n / all, n < all * .5 ? `Mixing starlight, ${n} of ${all}` : `Assembling the convoy, ${n} of ${all}`), [1]); boot?.step(.9, 'Raising the sun'); await beat(); const A = build(); atlas = R.tex(A.canvas); FR = A.f; band = R.tex(milky());
  neb = R.nebula(11.7, [.05, .09, .20], [.03, .07, .15]);
  world = Object.assign(planet(1, rng(41), { fx: 'cities', pal: 0 }), { res: innerWidth > 900 ? 2048 : 1024, L: [-.93, -.37], spin: .0016, tilt: 1.15 }); world.tex = R.surface(world);
  addEventListener('resize', size); size();
}
function size() {
  VW = innerWidth; VH = innerHeight; U = Math.max(.62, Math.min(1.5, Math.min(VW / 1100, VH / 700))); if (VW < 620) U = .74;
  const dpr = Math.min(devicePixelRatio || 1, 2); R.size(VW, VH, dpr);
  world.r = Math.max(VW * .74, VH * .62); world.x = VW * .10; world.y = VH * .23 + world.r;
  const D = Math.hypot(VW, VH) * 1.35, tilt = -.46;
  R.paintSky(VW * dpr, VH * dpr, () => {
    R.nebulaOnly(neb); R.sprite(band, [0, 0, 1, 1], 0, -VH * .16, D, D * .44, tilt, 1, 1, 1, .46, 1);
    const r = rng(77), n4 = () => (r() + r() + r() + r() - 2) / 2, C = Math.cos(tilt), Q = Math.sin(tilt);
    for (let i = 0; i < Math.min(3200, 700 + VW * VH / 480); i++) { const u = (r() - .5) * D, e = Math.cos(u / D * Math.PI), v = n4() * D * .14, q = r() ** 4, z = (1.2 + 1.7 * q) / dpr * (dpr > 1 ? 1.25 : 1), w = r(); R.sprite(atlas, FR.dot, u * C - v * Q, -VH * .16 + u * Q + v * C, z, z, 0, .8 + .2 * w, .88 + .08 * w, 1 - .16 * w, (.2 + .75 * q) * e, 1); }
    for (const [x, y, s, f, a] of [[-.36, -.30, 60, 'gal0', .5], [.38, -.08, 34, 'gal1', 2], [.29, -.41, 26, 'gal2', 1.1]]) R.sprite(atlas, FR[f], x * VW, y * VH, s, s, a, .85, .88, 1, .6, 1);
  });
  if (still) requestAnimationFrame(() => draw(6));
}
function draw(t) {
  const out = leaving ? Math.min(1, (performance.now() - leaving) / 900) : 0, dpr = Math.min(devicePixelRatio || 1, 2);
  for (const o of CONVOY) {   // fetch every picture before the frame starts
    const K = ship(o.k, o.f), id = o.k + o.f, m = models[id] ||= R.model(K.mesh(), K.pal), w = K.size * 2.6 * o.s * U; o.w = w; o.m = m; o.K = K;
    o.pic = R.shot(o, m, w * dpr, SUN, [1.12, 1.04, .94], K.glow || [.45, .75, 1], o.k === 'flagship');
  }
  const drop = VH > 520 && VH < 720 ? (720 - VH) / 1600 : 0;   // keeps the convoy clear of the button on short windows
  R.begin(0, 0, 1); R.sky(0, 0);
  for (let i = 0; i < 9; i++) { const x = ((i * .618 + .13) % 1 - .5) * VW, y = ((i * .377 + .07) % 1 - .5) * VH * .66 - VH * .16, b = .5 + .5 * Math.sin(t * (.6 + i * .13) + i * 2), q = 10 + i % 4 * 5; R.sprite(atlas, FR.flare, x, y, q, q, 0, .85, .93, 1, .16 + .5 * b, 1); }
  R.flush(); R.planet(world, t, world.L);
  // sunrise along the edge of the world
  const sx = world.x + world.L[0] * world.r, sy = world.y + world.L[1] * world.r; R.sprite(atlas, FR.glow, sx, sy, VW * .9, VH * .55, -.62, .35, .62, 1, .34, 1);
  for (const o of [...CONVOY].sort((a, b) => a.y - b.y)) {
    const span = 1 + (o.w * 1.6) / VW, p = ((o.x + t * o.v + .5 + 20 * span) % span) - .5 - (span - 1) / 2, rush = out * out * (1.2 + o.s * .5) * VW, c = Math.cos(o.a), n = Math.sin(o.a), x = p * VW + rush * c, y = (o.y + drop) * VH - (p * VW * .10) + Math.sin(t * .5 + o.x * 9) * 1.6 + rush * n * cT, s = o.w / 2.6;
    const at = q => [x + (q[0] * c - q[1] * n) * s, y + ((q[0] * n + q[1] * c) * cT - q[2] * sT) * s], g = o.K.glow || [.45, .75, 1], ang = Math.atan2(n * cT, c), burn = 1 + out * 5;
    for (const [i, j] of o.m.jets.entries()) { const [a, b] = at(j), r = j[3] * s, f = .9 + .1 * Math.sin(t * 27 + i * 2); R.sprite(atlas, FR.plume, a, b, r * 14 * f * burn, r * 4.2, ang, ...g, .95, 1, .92, 0); R.sprite(atlas, FR.glow, a, b, r * 8 * f, r * 8 * f, 0, ...g, .75, 1); R.sprite(atlas, FR.glow, a, b, r * 2.4, r * 2.4, 0, 1, 1, 1, .8, 1); }
    R.sprite(o.pic.tex, o.pic.f, x, y, o.w, o.w); if (o.k === 'flagship') R.flush();
    for (const [i, l] of o.m.lights.entries()) { const [a, b] = at(l), on = (t * .8 + i * .31 + o.x) % 1 < (l[3] === 'w' ? .08 : .5) ? .9 : .12, q = Math.max(3, s * .1), h = { r: [1, .14, .1], g: [.15, 1, .35], w: [1, 1, 1], a: [1, .6, .2] }[l[3]] || [.4, .8, 1]; R.sprite(atlas, FR.glow, a, b, q * 2.4, q * 2.4, 0, ...h, on * .8, 1); }
  }
  R.flush(); if (!body.classList.contains('lit')) { body.classList.add('lit'); boot?.done(); setTimeout(warm, 900); }
}
// While the title is up, fetch the game's files and get the graphics card ready, so that starting is quick.
let warmed = false; function warm() { if (warmed) return; warmed = true; for (const f of ['main', 'boot', 'platform', 'ports', 'gates', 'icons', 'missions', 'faces', 'sky', 'art', 'sound', 'keys', 'stats', 'trade', 'rules', 'corps']) { const l = document.createElement('link'); l.rel = f === 'boot' ? 'preload' : 'modulepreload'; if (f === 'boot') l.as = 'script'; l.href = `game/${f}.js`; document.head.append(l); } R.warm(); }
function frame(now) { const dt = Math.min(.05, (now - last) / 1000); last = now; clock += dt; draw(clock); requestAnimationFrame(frame); }

$('go').addEventListener('click', e => { if (e.ctrlKey || e.metaKey || e.shiftKey || leaving) return; e.preventDefault(); leaving = performance.now(); boot?.done(); body.classList.add('away'); const quick = still || !body.classList.contains('lit'); setTimeout(() => body.classList.add('dark'), quick ? 0 : 420); setTimeout(() => { location.href = $('go').href; }, quick ? 60 : 640); });
addEventListener('pageshow', e => { if (e.persisted) { leaving = 0; body.classList.remove('away', 'dark'); } });

// Without WebGL 2 the title still works, and the game page explains what's missing.
try { await setup(); if (!still) requestAnimationFrame(n => { last = n; frame(n); }); window.__splash = { draw, stop: () => { frame = () => { }; } }; } catch (e) { console.warn(e); R = null; boot?.done(); }

