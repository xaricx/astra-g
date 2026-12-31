// The galaxy and the planets. Looks come from ready-made palettes and effects, picked at random from a seed.
export const rng = s => () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t ^= t + Math.imul(t ^ t >>> 7, 61 | t); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const c = h => [parseInt(h.slice(0, 2), 16) / 255, parseInt(h.slice(2, 4), 16) / 255, parseInt(h.slice(4, 6), 16) / 255].map(v => Math.pow(v, 1.35)), P = s => s.split(' ').map(c);
export const TYPES = [
  { n: 'Lava world', pal: ['1a1211 4a3029 000000 000000 000000', '14141a 3d3a48 000000 000000 000000', '22100c 5e2c1c 000000 000000 000000'], air: ['ff5a24', 'ff7a3a', 'd8402a'], spin: .006, clouds: [0, .28], cc: '4a3a38', fx: ['ash'] },
  { n: 'Ocean world', pal: ['04214e 1a86b8 3f8f4a c0a868 8a7a66', '052a3e 1fa39a 5a9a50 d0b878 9a8a70', '0a1a5a 3a6ad0 4a8a6a b8a878 9090a0'], air: ['5ab4ff', '6fe0e8', '7a9cff'], spin: .008, clouds: [.52, .74], cc: 'ffffff', fx: ['aurora', 'lightning', 'cities'] },
  { n: 'Living world', pal: ['06254f 1f6fa8 2f6b2c a89058 7d6a55', '0a2840 2a7f90 4a7a24 c09a50 8a6a4a', '1a1440 4a4aa8 8a3a6a c07a90 6a4a6a', '0a3040 2a90a0 a86a24 d8b060 8a5a3a'], air: ['68b0ff', '7ac8ff', 'c08aff', '8ad8f0'], spin: .008, clouds: [.48, .68], cc: 'ffffff', fx: ['cities', 'cities', 'aurora', 'lightning'] },
  { n: 'Gas giant', pal: ['7a4a2c c89460 f0d8b0 b06a40 fff0d8', '24407a 5a8ad0 b8dcf4 3a62a8 f0faff', '5a2a5a b0608a f0b8b0 8a4080 ffe0d8', '4a5a2a a0a850 ece4a8 7a8a3a fffbe0', '6a2a1c c85a34 f4b070 8a3a24 ffe4b8', '1a5a6a 4ab0b0 c8f0e0 2a8090 f4fffa'], air: ['ffcf94', '8ac0ff', 'ffa0c8', 'e4e88a', 'ff9a62', '8af0e4'], spin: .014, clouds: [0, 0], cc: 'ffffff', fx: ['lightning', 'aurora', 'ring', 'ring', 'none'] },
  { n: 'Rocky world', pal: ['3a3432 6a605a 948880 b8aca0 d8d0c8', '40281e 7a4a34 a86c4c c8987a e0c0a8', '2a3038 505c6a 7a8a98 a0b0ba d0dae0'], air: ['60504a', '7a4a34', '4a5a6a'], spin: .004, clouds: [0, 0], cc: 'ffffff', fx: ['none', 'ring'] },
  { n: 'Ice world', pal: ['2a78b8 a8d0e8 f4fbff 6ab0dc ffffff', '3a5ab0 b8c4ec f6f6ff 8a8ae0 ffffff', '1a9a9a a8e4dc f4fffc 5ac8c0 ffffff'], air: ['a0dcff', 'b0b8ff', '9af4ea'], spin: .006, clouds: [.3, .5], cc: 'ffffff', fx: ['aurora', 'aurora', 'ring'] },
  { n: 'Desert world', pal: ['6a2e18 a8562c d08a4a e8b878 f8e0b0', '5a3a20 98703c c8a05c e4c88a fcecc0', '4a1a1a 8a3426 b85a3a d88a5a f0c098'], air: ['ffa868', 'ffd090', 'ff8a68'], spin: .007, clouds: [.25, .5], cc: 'f0c898', fx: ['none', 'cities', 'lightning'] },
  { n: 'Toxic world', pal: ['3a4a10 7a8a1c b8c03a dce07a f8f8c0', '4a2a5a 8a4a90 c07ab0 e0b0d0 fce8f4', '5a4a10 a8841c e0b83a f4dc7a fff4c0'], air: ['c8f04a', 'e08aff', 'ffd84a'], spin: .012, clouds: [.35, .55], cc: 'f4f8c8', fx: ['lightning', 'lightning', 'aurora'] },
];
export function planet(type, r, extra = {}) {
  const T = TYPES[type], pick = a => a[r() * a.length | 0], i = extra.pal ?? (r() * T.pal.length | 0), pal = P(T.pal[i]), e = extra.fx || pick(T.fx), hue = .9 + r() * .2, seed = [r() * 40, r() * 40, r() * 40];
  const cover = T.clouds[0] + r() * (T.clouds[1] - T.clouds[0]);
  return { type, kind: T.n, effect: e, pal: pal.map(p => [Math.min(1, p[0] * hue), p[1], Math.min(1, p[2] * (2 - hue))]), seed, k: [type === 1 ? .60 + r() * .03 : .47 + r() * .05, 2.2 + r() * 3.2, (r() - .5) * .8, r() < .7 ? 1 : 0], air: c(T.air[i % T.air.length]).map(v => v * (type === 4 ? .5 : 1)), cc: c(T.cc), spin: T.spin * (.7 + r() * .6) * (r() < .15 ? -1 : 1), rot0: r(), s1: r(), tilt: (r() - .5) * .9,
    fx: [cover, e === 'aurora' ? 1 : 0, e === 'lightning' ? 1 : 0, e === 'cities' ? 1 : 0], ring: e === 'ring' || extra.ring ? { tilt: (r() - .5) * .9, sq: .16 + r() * .2, a: pal[1].map(v => v * .8 + .1), b: pal[2].map(v => Math.min(1, v * .8 + .2)) } : null };
}
export const SUNS = [['Yellow star', 'ffe9a8', 'ff8a1c'], ['Red dwarf', 'ffb070', 'e8321a'], ['Blue giant', 'eaf6ff', '3a8aff'], ['White star', 'ffffff', '9ab8ff'], ['Orange star', 'ffd080', 'ff5a14']].map(([n, a, b]) => ({ n, a: c(a), b: c(b) }));
const NEB = [['3a1a6a', '0a3a7a'], ['6a1a3a', '2a1a6a'], ['0a4a5a', '1a2a7a'], ['5a3010', '4a1040'], ['104a3a', '10306a']].map(p => p.map(c));
const A = 'Acheron Bellwyn Corvane Deneth Eridu Farrow Galen Hespera Ilmar Jorvik Kessary Lyrane Morrow Nerith Ophira Pellan Quorra Rhosse Selkie Tannis Umbriel Veyra Wend Xanthe Yarrow Zephra'.split(' ');
const PN = 'Ash Brine Cinder Dapple Ember Fathom Gild Haze Iris Juniper Kelp Loam Mire Nacre Opal Pyre Quartz Rime Slate Thorn'.split(' ');
export const RANGE = [0, 9, 13, 18, 26];           // light years per jump for each drive level
export const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
export const reach = (G, from, d) => { const seen = new Map([[from, null]]), q = [from]; while (q.length) { const i = q.shift(); G.forEach((s, j) => { if (!seen.has(j) && dist(G[i], s) <= d) { seen.set(j, i); q.push(j); } }); } return seen; };
export function galaxy(seed) {
  for (let k = 0; k < 900; k++) {
    const r = rng(seed * 977 + k * 7919), G = []; let tries = 0; while (G.length < 24 && tries++ < 3000) { const p = { x: r() * 46, y: r() * 62 }; if (G.every(s => dist(s, p) > 6.2)) G.push(p); } if (G.length < 24) continue;
    const [a, b, d] = [1, 2, 3].map(l => reach(G, 0, RANGE[l]).size); if (a < 5 || a > 9 || b < 12 || b > 19 || d < 23) continue;
    const names = [...A].sort(() => r() - .5); G.forEach((s, i) => { Object.assign(s, { i, name: names[i], sun: SUNS[i ? r() * SUNS.length | 0 : 0], seed: r() * 1e9 | 0, neb: NEB[r() * NEB.length | 0], seen: false }); }); return G;
  }
  throw new Error('No galaxy found');
}
// ---- one star system on a hex grid ----
// Map size: how many tiles a system reaches from its star. The first five are only kept for games started on them. The two on offer hold fewer things for their size, so there's room to fly.
export const SIZES = [['Small', 7], ['Medium', 9], ['Large', 12], ['Standard', 12, 1.18], ['Huge', 16, 1.7], ['Standard', 12, 1.18, 4], ['Huge', 16, 1.7, 4]]; export let RAD = 9, MORE = 1, HOME = 0; export const setSize = k => { RAD = SIZES[k][1]; HOME = SIZES[k][3] || 0; MORE = SIZES[k][2] || (3 * RAD * (RAD + 1) + 1) / 271; }, tiles = k => 3 * SIZES[k][1] * (SIZES[k][1] + 1) + 1;
export const S = 40, YS = .84, hx = (q, r) => [S * 1.732 * (q + r / 2), S * 1.5 * YS * r], hd = (q, r, a = 0, b = 0) => Math.max(Math.abs(q - a), Math.abs(r - b), Math.abs(q + r - a - b)), key = (q, r) => q * 100 + r;
export const DIR = [[1, 0], [0, 1], [-1, 1], [-1, 0], [0, -1], [1, -1]];
export function system(star, showcase) {
  for (let att = 0; att < 200; att++) {
    const r = rng(star.seed + att * 101), cells = []; for (let q = -RAD; q <= RAD; q++) for (let b = -RAD; b <= RAD; b++) if (hd(q, b) <= RAD) cells.push([q, b]);
    const blocked = new Set(cells.filter(([q, b]) => hd(q, b) <= 1).map(x => key(...x))), planets = [], names = [...PN].sort(() => r() - .5), base = showcase ? 5 : 3 + (r() * 3 | 0), n = MORE === 1 ? base : Math.max(2, Math.min(8, Math.round(base * MORE))); let pool = [...Array(8).keys()].sort(() => r() - .5); if (showcase) pool = [2, 3, 0, 5, 1, 4, 6, 7];
    for (let i = 0; i < n; i++) { const big = pool[i] === 3, need = big ? 2 : 1; let spot; for (let t = 0; t < 120 && !spot; t++) { const x = cells[r() * cells.length | 0], d = hd(...x); if (d > 3 && d <= RAD - need - 1 && planets.every(p => hd(...x, p.q, p.b) >= 4 + need + (p.type === 3 ? 1 : 0))) spot = x; } if (!spot) continue; const p = planet(pool[i], r, showcase && i < 5 ? { fx: ['cities', 'ring', 'ash', 'aurora', 'lightning'][i], pal: [0, 0, 1, 0, 0][i] } : {}); [p.x, p.y] = hx(...spot); p.q = spot[0]; p.b = spot[1]; p.r = big ? 92 + r() * 14 : 48 + r() * 18; p.name = star.name + ' ' + names[i]; planets.push(p); cells.forEach(([q, b]) => { if (hd(q, b, ...spot) <= (big ? 1 : 0) || Math.hypot(hx(q, b)[0] - p.x, hx(q, b)[1] - p.y) < p.r + 12) blocked.add(key(q, b)); }); }
    if (planets.length < Math.min(n, MORE < 1 ? 2 : 3)) continue;
    const free = (a, d1, d2) => { const o = cells.filter(([q, b]) => !blocked.has(key(q, b)) && hd(q, b) >= d1 && hd(q, b) <= d2 && a(q, b)); return o[r() * o.length | 0]; };
    const stations = planets.slice(0, 1 + (r() * 2 | 0)).map((p, i) => { const s = free((q, b) => { const d = hd(q, b, p.q, p.b); return d <= (p.type === 3 ? 3 : 2); }, 2, RAD - 1); if (s) blocked.add(key(...s)); return s && { q: s[0], b: s[1], x: hx(...s)[0], y: hx(...s)[1], name: ['Port ', 'Station '][i] + names[10 + i] }; }).filter(Boolean);
    const ng = 1 + (r() < .55 ? 1 : 0), gates = []; for (let i = 0; i < ng; i++) { const g = free((q, b) => !gates.length || hd(q, b, gates[0].q, gates[0].b) > RAD + 2, RAD - 1, RAD - 1); if (g) { gates.push({ q: g[0], b: g[1], x: hx(...g)[0], y: hx(...g)[1] }); blocked.add(key(...g)); } }
    const rocks = [], field = new Set(); for (let i = 0, nr = Math.round(9 * MORE); i < nr; i++) { const c0 = free(() => true, 4, RAD); if (c0) { blocked.add(key(...c0)); field.add(key(...c0)); const [x, y] = hx(...c0); for (let k = 0; k < 3; k++) rocks.push({ x: x + (r() - .5) * 40, y: y + (r() - .5) * 40, s: 9 + r() * 17, a: r() * 6, w: (r() - .5) * .3, k: r() * 3 | 0 }); } }
    if (!gates.length || !stations.length) continue;
    { const x = rng(star.seed * 3 + 71), roll = x(), usual = roll < .49 ? 1 : roll < .79 ? 2 : roll < .93 ? 3 : 4, goal = HOME && showcase ? HOME : MORE === 1 ? 0 : Math.max(1, Math.floor(usual * MORE + x() * (MORE < 1 ? .55 : 1))), extra = MORE !== 1 ? (stations.splice(goal).forEach(s => blocked.delete(key(s.q, s.b))), goal - stations.length) : stations.length < 2 ? 0 : roll < .58 ? 0 : roll < .86 ? 1 : 2; for (let i = 0; i < extra; i++) { const n = stations.length, p = planets[n % planets.length], near = cells.filter(([q, b]) => !blocked.has(key(q, b)) && hd(q, b) >= 2 && hd(q, b) < RAD && hd(q, b, p.q, p.b) <= (p.type === 3 ? 4 : 3) && stations.concat(gates).every(s => hd(q, b, s.q, s.b) > 1)); if (!near.length) continue; const s = near[x() * near.length | 0]; blocked.add(key(...s)); stations.push({ q: s[0], b: s[1], x: hx(...s)[0], y: hx(...s)[1], name: ['', 'Station ', 'Camp ', 'Point ', 'Dock ', 'Base ', 'Cape ', 'Gate '][n] + names[(12 + n) % 20] }); } }
    field.forEach(k => blocked.delete(k));   // asteroid fields can be crossed, at double cost
    return { star, cells, field, blocked, planets, stations, gates, rocks, docks: new Set([...stations, ...gates].map(d => key(d.q, d.b))) };
  }
}
// Cheapest way to every tile from one place. Asteroid fields cost 2; planets block; docks can only be a destination.
// `occ` holds other ships: you can fly through those tiles (`full`), but not stop on one.
export function spread(sys, from, occ, light = false) {   // light: this ship crosses asteroids at no extra cost
  const best = new Map([[key(...from), { c: 0, s: 0, at: from, prev: null, end: false }]]), Q = [[], [], []]; Q[0].push(from); for (let c = 0; c < Q.length; c++) for (const x of Q[c] || []) { const k = key(...x); if (best.get(k).c !== c || c && (sys.blocked.has(k))) continue; for (const [a, b] of DIR) { const y = [x[0] + a, x[1] + b], n = key(...y); if (hd(...y) > RAD || sys.blocked.has(n) && !sys.docks.has(n)) continue; const d = c + (!light && sys.field.has(n) ? 2 : 1), o = best.get(n); if (o && o.c <= d) continue; best.set(n, { c: d, s: d - c, at: y, prev: k, end: sys.blocked.has(n), full: occ.has(n) }); (Q[d] ||= []).push(y); } } return best;
}
// Of all the equally quick routes, take the one that stays closest to a straight line.
export function pathTo(best, to) {
  const goal = best.get(key(...to)); if (!goal) return []; const start = [...best.values()].find(n => n.c === 0), [ax, ay] = hx(...start.at), [bx, by] = hx(...to), L = Math.hypot(bx - ax, by - ay) || 1, off = n => { const [x, y] = hx(...n.at); return Math.abs((bx - ax) * (ay - y) - (ax - x) * (by - ay)) / L; };
  const memo = new Map([[start, { v: 0, p: null }]]), solve = n => { if (memo.has(n)) return memo.get(n); let r = { v: Infinity, p: null }; memo.set(n, r); for (const [a, b] of DIR) { const m = best.get(key(n.at[0] + a, n.at[1] + b)); if (!m || m.c + n.s !== n.c || m.end && m.c) continue; const q = solve(m).v; if (q < r.v) r = { v: q, p: m }; } r.v += off(n) ** 2; memo.set(n, r); return r; };
  solve(goal); const p = []; for (let n = goal; n; n = memo.get(n).p) p.unshift(n); return p;
}
// ---- theme colours: one per system, chosen so systems near each other never look alike ----
export const THEMES = ['#ff8673', '#ffb04d', '#ffe85c', '#a6ea62', '#3fe3c4', '#62c3ff', '#a795ff', '#ff86da', '#dfe6f2'];
const lab = h => { const [r, g, b] = [1, 3, 5].map(i => { const v = parseInt(h.slice(i, i + 2), 16) / 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }), l = Math.cbrt(.4122 * r + .5363 * g + .0515 * b), m = Math.cbrt(.2119 * r + .6807 * g + .1074 * b), s = Math.cbrt(.0883 * r + .2817 * g + .63 * b); return [.2105 * l + .7936 * m - .0041 * s, 1.978 * l - 2.4286 * m + .4506 * s, .0259 * l + .7828 * m - .8087 * s]; };
export const GAP = THEMES.map(a => THEMES.map(b => { const p = lab(a), q = lab(b); return Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]); }));
export function paint(G) {
  const near = G.map((s, i) => G.map((t, j) => [j, dist(s, t)]).filter(([j, d]) => j !== i && d <= RANGE[4])), cost = (P, i) => near[i].reduce((n, [j, d]) => { const g = GAP[P[i]][P[j]], w = d <= RANGE[1] ? 6 : d <= RANGE[2] ? 3 : d <= RANGE[3] ? 1.5 : .4; return n + w * ((g < .01 ? 60 : 0) + (g < .14 && d <= RANGE[2] ? 25 : 0) + .02 / (g * g + .004)); }, 0);
  let best = null; for (let k = 0; k < 60; k++) { const r = rng(k + 5), P = G.map(() => r() * THEMES.length | 0); for (let go = true, n = 0; go && n < 40; n++) { go = false; for (let i = 0; i < G.length; i++) { const was = P[i]; let c = cost(P, i), pick = was; for (let t = 0; t < THEMES.length; t++) { P[i] = t; const x = cost(P, i); if (x < c - 1e-9) { c = x; pick = t; } } P[i] = pick; if (pick !== was) go = true; } } const sum = G.reduce((n, _, i) => n + cost(P, i), 0); if (!best || sum < best.sum) best = { sum, P }; }
  G.forEach((s, i) => { s.hue = THEMES[best.P[i]]; s.tint = [1, 3, 5].map(k => parseInt(s.hue.slice(k, k + 2), 16) / 255); s.ti = best.P[i]; }); return G;
}
// No two stations in the galaxy share a name, or it's hard to tell which one a price came from.
export function christen(G) { const used = new Set(), PRE = ['Port ', 'Station ', 'Camp ', 'Point ', 'Dock ', 'Base ', 'Cape ']; G.forEach((s, i) => s.sys.stations.forEach((t, j) => { for (let k = 0; used.has(t.name); k++) t.name = PRE[(j + k) % 7] + PN[(i * 7 + j * 3 + k * 5) % PN.length]; used.add(t.name); })); }
export const chart = (G, k) => { setSize(k); G.forEach((s, i) => s.sys = system(s, i === 0)); christen(G); return G; };
// ---- how safe each system is, from pirate country (0) to heavily policed (4) ----
export const SAFETY = [['Hostile', '#ff6f61', 'Pirates rule here. No patrols, and ports ask no questions.'], ['Risky', '#ffab5e', 'Pirates are common and patrols are rare.'], ['Neutral', '#c3cad8', 'The odd pirate, the odd patrol.'], ['Guarded', '#7cc4ff', 'Patrols keep most pirates away.'], ['Policed', '#6f93ff', 'Patrols everywhere. Pirates stay out, and smugglers should too.']];
export function police(G) {
  const r = rng(4711), bag = [0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4]; for (let i = bag.length - 1; i; i--) { const j = r() * (i + 1) | 0;[bag[i], bag[j]] = [bag[j], bag[i]]; } G.forEach((s, i) => s.sec = i ? bag[i - 1] : 3);
  const near = G.map((s, i) => i).filter(i => i && dist(G[i], G[0]) <= RANGE[1]).sort((a, b) => dist(G[a], G[0]) - dist(G[b], G[0])); near.slice(0, 2).forEach((i, n) => { if (G[i].sec > 1 && G[i].sec < 4) return; const o = G.find((s, j) => j && !near.includes(j) && s.sec === 2 + n) || G.find((s, j) => j && !near.includes(j) && s.sec > 1); [G[i].sec, o.sec] = [o.sec, G[i].sec]; }); return G;   // two gentle neighbours to start with
}
// How many pirates and patrols fly there. Pirate country fills up as the game goes on.
export const crowd = (sec, turn) => { const p = [3, 2, 1, .5, 0][sec], c = [0, .4, 1, 2, 3][sec]; return [Math.min(p, turn < 25 ? 1 : turn < 50 ? 2 : 3) * MORE, c * MORE]; };
// ---- who runs each system: five factions, each holding the space around its capital ----
export function claim(G, n = 5) {
  const caps = [0]; while (caps.length < n) { let best = -1, bd = -1; G.forEach((s, i) => { const d = Math.min(...caps.map(c => dist(s, G[c]))); if (!caps.includes(i) && d > bd) { bd = d; best = i; } }); caps.push(best); }
  const most = Math.ceil(G.length / n), count = Array(n).fill(0); G.forEach(s => s.fac = -1); caps.forEach((c, f) => { G[c].fac = f; count[f]++; });
  const L = []; G.forEach((s, i) => caps.forEach((c, f) => L.push([dist(s, G[c]), i, f]))); L.sort((a, b) => a[0] - b[0]); for (const [, i, f] of L) if (G[i].fac < 0 && count[f] < most) { G[i].fac = f; count[f]++; } G.caps = caps; return G;
}
