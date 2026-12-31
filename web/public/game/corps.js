// Rival trading companies. They follow the same market as the player: real buying, real selling, real travel time.
import * as T from './trade.js';
export const CORPS = [{ n: 'Halcyon Line', f: 1, c: '#ff9d5c', rgb: [1, .60, .32] }, { n: 'Vantor Group', f: 2, c: '#ff7ac6', rgb: [1, .46, .78] }];
export let GOAL = 5, SIEGE = 10, HASTE = 1; export const LEVELS = [['Easy', .36, 90], ['Normal', .52, 74], ['Hard', .75, 52]];
export const value = m => T.price(m), holds = (S, G, c) => G.reduce((n, s) => n + s.sys.stations.filter(x => x.m.co === c).length, 0), mineCount = G => G.reduce((n, s) => n + s.sys.stations.filter(x => x.m.own).length, 0);
let legs = null, hop = {};
export const resize = k => { GOAL = [4, 5, 5, 5, 5, 5, 5][k]; SIEGE = [8, 10, 14, 14, 18, 14, 18][k]; HASTE = [1, 1, 1.25, 1.25, 1.45, 1.25, 1.45][k]; legs = null; hop = {}; }, aim = n => { GOAL = n; }, remap = () => { legs = null; };
// Travel times between every pair of stations, worked out once.
function prepare(G, W) { legs = G.map(s => { const D = [...s.sys.stations, ...s.sys.gates]; return D.map(a => { const b = W.spread(s.sys, [a.q, a.b], new Set()); return D.map(d => b.get(W.key(d.q, d.b))?.c ?? 20); }); }); hop = {}; }
export function days(G, W, a, b, mv, lvl) { if (!legs) prepare(G, W); if (a[0] === b[0]) return Math.max(1, Math.ceil(legs[a[0]][a[1]][b[1]] / mv)); const k = a[0] + ':' + lvl, m = hop[k] ||= W.reach(G, a[0], W.RANGE[lvl]); if (!m.has(b[0])) return 0; let h = 0; for (let i = b[0]; m.get(i) != null; i = m.get(i)) h++; const near = x => { const n = G[x[0]].sys.stations.length; return Math.min(...legs[x[0]][x[1]].slice(n)); }; return Math.ceil(near(a) / mv) + Math.ceil(near(b) / mv) + h + (h - 1) * 2; }
export function found(S, G, W, level = 1) {
  const far = G.map((s, i) => [i, W.dist(s, G[0])]).sort((a, b) => b[1] - a[1]), near = W.reach(G, 0, W.RANGE[2]), out = far.filter(([i]) => !near.has(i)); S.level = level; S.raid = null; S.nextRaid = S.turn + 100;
  const homes = [far[3][0], far.find(([i]) => W.dist(G[i], G[far[3][0]]) > 25)?.[0] ?? far[8][0]]; if (G.caps) CORPS.forEach((c, i) => homes[i] = G.caps[c.f]); else if (Math.random() < .5) homes.reverse(); S.corps = CORPS.map((_, c) => ({ cr: 90, ships: [{ at: [homes[c], 0], eta: 0, cargo: {} }], since: S.turn })); G.forEach(s => s.sys.stations.forEach(x => { delete x.m.co; delete x.m.press; }));
}
export function turn(S, G, W, rnd = Math.random, build = () => null) {   // returns what the player should hear about; build(system, company) puts up a station
  const out = [], [, pace0, gap] = LEVELS[S.level], order = S.turn % 2 ? [0, 1] : [1, 0]; order.forEach(c => { const C = S.corps[c], ahead = holds(S, G, c) - holds(S, G, 1 - c), pace = pace0 * (ahead > 1 ? .7 : ahead < -1 ? 1.4 : 1);
    const age = S.turn - C.since, lvl = age < 45 ? 1 : age < 120 ? 2 : 3, hold = Math.round((age < 35 ? 4 : age < 80 ? 7 : age < 150 ? 11 : 14)), had = holds(S, G, c); G.forEach(s => s.sys.stations.forEach(x => { if (x.m.co === c) C.cr += T.rent(x.m) * pace / HASTE; }));
    const want = age < 50 ? 1 : age < 120 ? 2 : 3; if (C.ships.length < want && C.cr > 220) { C.cr -= 150; C.ships.push({ at: [...C.ships[0].at], eta: 0, cargo: {} }); }
    for (const v of C.ships) {
      if (v.eta > 0 && --v.eta > 0) continue; if (v.to) { v.at = v.to; v.to = null; } const [i, j] = v.at, m = G[i].sys.stations[j].m, ev = T.eventAt(S, i), P = { get cr() { return C.cr; }, set cr(x) { C.cr = x; }, cargo: v.cargo, hold };
      for (const g of T.KEYS) while (v.cargo[g]) { const r = T.sell(P, m, g, ev); if (!r) break; if (r.gain > 0) C.cr += r.gain * (pace / HASTE - 1); }
      const own = holds(S, G, c), price = T.founding(own); if (own < GOAL && C.cr > price + 70 && S.turn >= (C.next || 0)) { const st = build(i, c); if (st) { C.next = S.turn + Math.round(gap * HASTE * (.75 + rnd() * .5) * (ahead > 1 ? 1.35 : ahead < -1 ? .7 : 1)); C.cr -= price; st.m.co = c; legs = null; out.push({ t: 'buy', c, at: [i, G[i].sys.stations.indexOf(st)], n: own + 1 }); } }
      let best = null; G.forEach((s, a) => s.sys.stations.forEach((d, b) => { if (a === i && b === j) return; const t = days(G, W, v.at, [a, b], 3.5, lvl); if (!t) return; const e2 = T.eventAt(S, a); for (const g of T.KEYS) { if (T.GOODS[g].bad) continue; const p = T.ask(m, g, ev), n = Math.min(hold, m.stock[g], Math.max(0, C.cr - 10) / p | 0), gain = n ? n * (T.bid(d.m, g, e2) * .85 - p * 1.1) : 0, sc = (Math.max(0, gain) + 1) / t * (.85 + rnd() * .3); if (!best || sc > best.sc) best = { sc, a, b, t, g: gain > 0 ? g : null }; } }));
      if (!best) continue; if (best.g) while (T.buy(P, m, best.g, ev)); v.to = [best.a, best.b]; v.eta = best.t;
    }
    C.cr = Math.max(0, Math.round(C.cr));
  });
  G.forEach(s => s.sys.stations.forEach(x => { if (x.m.press && x.m.pressT !== S.turn) x.m.press = Math.max(0, x.m.press - 1); }));
  if (S.raid && S.turn >= S.raid.until) { const { at: [i, j], c } = S.raid, m = G[i].sys.stations[j].m, pay = value(m); S.raid = null; if (m.own) { m.own = false; m.co = c; delete m.up; S.cr += pay; S.corps[c].cr = Math.max(0, S.corps[c].cr - pay); out.push({ t: 'lost', c, at: [i, j], pay }); } }
  if (!S.raid && S.turn >= S.nextRaid) { const list = []; G.forEach((s, i) => s.sys.stations.forEach((x, j) => { if (x.m.own && (x.m.up?.guns || 0) < 3) list.push([i, j]); })); const c = S.corps[0].cr >= S.corps[1].cr ? 0 : 1; if (list.length >= 2 && S.corps[c].cr > 250) { const at = list[rnd() * list.length | 0]; S.raid = { at, c, until: S.turn + SIEGE + 4 * (G[at[0]].sys.stations[at[1]].m.up?.guns || 0) }; S.nextRaid = S.turn + [110, 85, 65][S.level]; out.push({ t: 'raid', c, at }); } }
  return out;
}
export function winner(S, G) { if (mineCount(G) >= GOAL) return 'you'; for (const c of [0, 1]) if (holds(S, G, c) >= GOAL) return c; return null; }
export const worth = (S, G, c) => S.corps[c].cr + 100 * S.corps[c].ships.length + G.reduce((n, s) => n + s.sys.stations.reduce((a, x) => a + (x.m.co === c ? value(x.m) : 0), 0), 0);
