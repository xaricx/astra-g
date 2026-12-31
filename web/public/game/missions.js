// Who owns which port, and the work people offer. Plain data and no drawing, so tests can run it too.
export const own = m => m.own || m.out ? null : m.fo ?? null;
// Core systems belong to one faction. Along the borders ports are mixed, and some answer to nobody.
export function divide(G, W) {
  G.forEach((s, i) => { const f = s.fac, home = W.dist(s, G[G.caps[f]]), near = G.caps.map((c, g) => [W.dist(s, G[c]), g]).filter(x => x[1] !== f).sort((a, b) => a[0] - b[0])[0], edge = i && !G.caps.includes(i) && home / near[0] > .22, r = W.rng(s.seed + 991); s.sys.stations.forEach(x => { if (x.m.own) { delete x.m.fo; return; } const q = r(); x.m.fo = !edge ? f : q < .42 ? f : q < .70 ? near[1] : null; delete x.m.co; }); });
  return G.caps.map((i, f) => [i, 0]);
}
export const ports = (G, f) => G.flatMap((s, i) => s.sys.stations.map((x, j) => [i, j, x]).filter(([, , x]) => own(x.m) === f));
// The faction that holds more than half of a system's ports, or null when nobody clearly does.
export function ruler(y) { const n = {}; let all = 0; for (const { m } of y.stations) { all++; const f = own(m); if (f != null) n[f] = (n[f] || 0) + 1; } for (const f in n) if (n[f] > all / 2) return +f; return null; }
export const holders = y => [...new Set(y.stations.map(x => own(x.m)).filter(f => f != null))];
export const TYPES = {   // icon, name, danger 0-3, reputation it earns
  parcel: ['racks', 'Deliver a parcel', 0, 4], express: ['drive3', 'Rush delivery', 0, 5], people: ['outpost', 'Carry passengers', 0, 5], supply: ['racks', 'Bring supplies', 0, 7], relief: ['drones', 'Relief run', 0, 10], ore: ['laser', 'Mining contract', 0, 5], smuggle: ['cloak', 'Quiet cargo', 1, 4],
  escort: ['garrison', 'Escort a hauler', 1, 8], defend: ['fortress', 'Defend the port', 2, 10], patrol: ['scan1', 'Patrol sweep', 1, 5],
  bounty: ['plasma', 'Pirate bounty', 2, 8], base: ['batteries', 'Destroy a pirate station', 3, 14], raid: ['missile', 'Raid their convoy', 2, 12], siege: ['turrets', 'Knock out a port', 3, 20], block: ['rail', 'Break a blockade', 2, 10],
  survey: ['scan3', 'Survey a system', 0, 5], spy: ['scan2', 'Scan their port', 1, 8], salvage: ['network', 'Salvage a wreck', 1, 5], rescue: ['drones', 'Rescue a crew', 0, 8],
  treaty: ['charter', 'Treaty mission', 2, 0], relic: ['aegis', 'The old drive', 3, 5], ghost: ['cloakd', 'The ship that isn’t there', 3, 5],
};
// One offer is a list of steps, done in order. go: be at a tile. dock: be at a port. bring: hand over goods.
// kill: destroy marked ships. hold: stay in the system. escort: see a ship safely in. fell: knock out a port.
export function offers({ S, G, W, T, reach, trip, fresh = [], max = 5, rate = 8, rnd = Math.random }, i, j) {
  const st = G[i].sys.stations[j], f = own(st.m), rep = f == null ? 0 : S.rep[f], t = S.turn, L = [], pick = a => a[rnd() * a.length | 0], foes = f == null ? [] : S.wars.filter(w => w.a === f || w.b === f).map(w => w.a === f ? w.b : w.a); if (rep <= -60) return [];
  const near = reach.filter(k => k !== i), portsAt = (k, ok = () => 1) => G[k].sys.stations.map((x, n) => [k, n, x]).filter(p => !(p[0] === i && p[1] === j) && !p[2].m.out && ok(p[2].m, p)), all = (ok) => [i, ...near].flatMap(k => portsAt(k, ok)), tile = (k, far = 4) => { const y = G[k].sys, c = y.cells.filter(c => W.hd(...c) >= far && !y.blocked.has(W.key(...c)) && !y.field.has(W.key(...c))); return c.length ? pick(c) : null; };
  const days = to => trip([i, j], to)?.t ?? 14, pay = (n, k = 1) => Math.round((n + 1) * rate * .8 * k * (1 + .05 * (st.m.std || 0) + (rep > 0 ? rep * .003 : rep < -20 ? rep * .003 : 0)));
  const add = (type, n, steps, o = {}) => L.push({ id: 'm' + t + '_' + i + '_' + j + '_' + L.length + (rnd() * 1e4 | 0), type, f, from: [i, j], steps, s: 0, by: t + Math.ceil(n * 1.9) + 6, span: Math.ceil(n * 1.9) + 6, pay: pay(n, o.k), ...o });
  const wants = T.ECON[st.m.econ].wants.filter(g => T.legal(st.m, g)), quiet = all(m => m.law > 0);
  const MAKE = {
    express: () => { const p = pick(all()); if (!p) return; const n = days(p); add('express', n, [{ k: 'dock', to: [p[0], p[1]] }], { k: 1.7, by: t + n + 3, span: n + 3 }); },
    people: () => { const p = pick(all()); if (p) add('people', days(p), [{ k: 'dock', to: [p[0], p[1]] }], { k: 1.35, calm: 1 }); },
    supply: () => { const g = pick(wants), n = 5 + (rnd() * 4 | 0); if (g) add('supply', 9, [{ k: 'bring', to: [i, j], g, n, had: 0 }], { pay: Math.round(T.GOODS[g].base * n * 1.35 + 8 * rate) }); },
    relief: () => { const e = S.events.filter(e => (e.i === i || near.includes(e.i)) && ['drought', 'famine', 'plague'].includes(e.k)), v = pick(e); if (!v) return; const g = { drought: 'water', famine: 'food', plague: 'medicine' }[v.k], p = pick(G[v.i].sys.stations.map((x, n) => [v.i, n, x]).filter(p => !p[2].m.out)); if (p) add('relief', days(p) + 5, [{ k: 'bring', to: [p[0], p[1]], g, n: 6, had: 0 }], { pay: Math.round(T.GOODS[g].base * 6 * 1.6 + (days(p) + 4) * rate), by: Math.min(v.until + 4, t + 40) }); },
    ore: () => add('ore', 10, [{ k: 'bring', to: [i, j], g: 'ore', n: 8, had: 0 }], { pay: Math.round(8 * 10 + 7 * rate) }),
    smuggle: () => { const p = pick(quiet); if (p) add('smuggle', days(p), [{ k: 'dock', to: [p[0], p[1]] }], { k: 2.1, hot: 1 }); },
    escort: () => { const p = pick(portsAt(i)); if (p) add('escort', 8, [{ k: 'escort', i, to: [p[0], p[1]] }], { k: 1.7 }); },
    defend: () => add('defend', 7, [{ k: 'hold', i, to: [i, j], turns: 6, n: 0 }], { k: 2.1 }),
    patrol: () => { const a = [0, 1, 2].map(() => tile(i, 5)).filter(Boolean); if (a.length > 2) add('patrol', 9, a.map(at => ({ k: 'go', i, at, r: 1 })), { k: 1.1 }); },
    bounty: () => { const k = pick([i, ...near]); add('bounty', k === i ? 6 : 13, [{ k: 'kill', i: k, who: 'ace', n: 1, x: 0 }], { k: 1.7 }); },
    base: () => { const k = pick([i, ...near].filter(k => G[k].sec < 3)); if (k != null) add('base', 16, [{ k: 'kill', i: k, who: 'base', n: 1, x: 0 }], { k: 2.4 }); },
    raid: () => { const e = pick(foes), k = pick([i, ...near].filter(k => holders(G[k].sys).includes(e))); if (k != null) add('raid', 15, [{ k: 'kill', i: k, who: 'convoy', foe: e, n: 2, x: 0 }], { k: 2, foe: e }); },
    siege: () => { const e = pick(foes), p = pick(all((m) => own(m) === e)); if (p) add('siege', 24, [{ k: 'fell', to: [p[0], p[1]] }], { k: 3, foe: e }); },
    block: () => { const e = pick(foes); if (e != null) add('block', 6, [{ k: 'kill', i, who: 'warship', foe: e, n: 1, x: 0 }], { k: 2, foe: e }); },
    survey: () => { const k = pick(fresh.length && rnd() < .7 ? fresh : near) ?? pick(fresh); if (k == null) return; const a = [0, 1, 2].map(() => tile(k, 5)).filter(Boolean); if (a.length > 2) add('survey', 17, a.map(at => ({ k: 'go', i: k, at, r: 1 })), { k: 1.1 }); },
    spy: () => { const p = pick(all((m) => { const o = own(m); return o != null && o !== f && (foes.includes(o) || S.rep[o] < 0); })); if (p) add('spy', days(p) + 2, [{ k: 'go', i: p[0], at: [p[2].q, p[2].b], r: 2, near: [p[0], p[1]] }, { k: 'dock', to: [i, j] }], { k: 1.4, foe: own(p[2].m) }); },
    salvage: () => { const k = pick([i, ...near]), at = tile(k, 5); if (at) add('salvage', k === i ? 6 : 13, [{ k: 'go', i: k, at, r: 0, wreck: 1 }, { k: 'dock', to: [i, j] }], { k: 1.1 }); },
    rescue: () => { const k = pick([i, ...near]), at = tile(k, 6); if (at) add('rescue', k === i ? 6 : 12, [{ k: 'go', i: k, at, r: 0, stray: 1 }, { k: 'dock', to: [i, j] }], { k: 1.2 }); },
  };
  // people who like you trust you with more; people who don't, offer little
  let kinds = f == null ? ['express', 'people', 'supply', 'ore', 'smuggle', 'salvage', 'rescue', 'bounty', 'survey'] : ['express', 'people', 'supply', 'relief', 'relief', 'ore', 'patrol', 'bounty', 'survey', 'salvage', 'rescue', ...(st.m.law < 2 ? ['smuggle'] : []), ...(rep >= 8 || foes.length ? ['escort', 'defend', 'spy'] : []), ...(foes.length ? ['raid', 'block', 'raid', 'spy'] : []), ...(rep >= 20 ? ['base', ...(foes.length ? ['siege'] : [])] : [])];
  if (rep <= -20) kinds = ['supply', 'ore', 'express', 'patrol']; const want = max; for (let q = 0; q < 24 && L.length < want && kinds.length; q++) { const k = pick(kinds); kinds = kinds.filter(x => x !== k); MAKE[k]?.(); }
  if (L.length && L.every(m => TYPES[m.type][2] > 0)) { const k = L.length; MAKE[fresh.length ? 'survey' : 'express'](); if (L.length > k) L.splice(0, 1); }   // always something for a quiet life
  return L;
}
// What a faction asks before it signs. With an ally of yours on the other side, it's peace they want.
export function treaty({ S, G, W, reach, rnd = Math.random }, f, at) {
  const allyFoe = S.wars.filter(w => w.a === f || w.b === f).map(w => w.a === f ? w.b : w.a).find(e => S.ally[e]), cap = S.cap[f], base = { id: 'treaty' + f + '_' + S.turn, type: 'treaty', f, from: at, s: 0, pay: 0, by: S.turn + 90, span: 90 };
  if (allyFoe != null) return { ...base, peace: allyFoe, title: 'Broker a peace', steps: [{ k: 'dock', to: S.cap[allyFoe] }, { k: 'dock', to: cap }] };
  const wild = G.map((_, i) => i).filter(i => G[i].sec < 3).sort((a, b) => W.dist(G[a], G[cap[0]]) - W.dist(G[b], G[cap[0]]))[f % 2];
  return { ...base, title: 'Prove yourself', steps: [{ k: 'kill', i: wild, who: 'base', n: 1, x: 0 }, { k: 'dock', to: cap }] };
}
export function relic({ S, G, W, rnd = Math.random }, at) {   // three old beacons, a guardian, and home again
  const L = G.map((_, i) => i).filter(i => i && i !== at[0]).sort((a, b) => W.dist(G[b], G[at[0]]) - W.dist(G[a], G[at[0]])), tile = k => { const y = G[k].sys, c = y.cells.filter(c => W.hd(...c) >= 6 && !y.blocked.has(W.key(...c)) && !y.field.has(W.key(...c))); return c[rnd() * c.length | 0]; };
  return { id: 'relic' + S.turn, type: 'relic', f: null, from: at, s: 0, pay: 0, by: S.turn + 400, span: 400, steps: [L[6], L[3], L[0]].map(i => ({ k: 'go', i, at: tile(i), r: 0, wreck: 1 })).concat([{ k: 'kill', i: L[0], who: 'guardian', n: 1, x: 0 }, { k: 'dock', to: at }]) };
}
export function ghost({ S, G, W, rate = 8, rnd = Math.random }, at, reach) {   // two last sightings, then the ship itself, far out where nobody patrols
  const L = reach.filter(i => i !== at[0]), wild = L.filter(i => G[i].sec < 3), N = (wild.length > 2 ? wild : L).sort((a, b) => W.dist(G[a], G[at[0]]) - W.dist(G[b], G[at[0]])), tile = k => { const y = G[k].sys, c = y.cells.filter(c => W.hd(...c) >= 5 && !y.blocked.has(W.key(...c)) && !y.field.has(W.key(...c))); return c[rnd() * c.length | 0]; }, p = [N[0] ?? at[0], N[1] ?? N[0] ?? at[0], N[2] ?? N[0] ?? at[0]];
  return { id: 'ghost' + S.turn, type: 'ghost', f: null, from: at, s: 0, pay: Math.round(40 * rate), by: S.turn + 200, span: 200, steps: [...p.slice(0, 2).map(i => ({ k: 'go', i, at: tile(i), r: 0 })), { k: 'kill', i: p[2], who: 'guardian', n: 1, x: 0 }, { k: 'dock', to: at }] };
}
