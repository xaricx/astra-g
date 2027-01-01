// The economy. No drawing here, so the tests can run it too. All state is plain data on each station.
import { rng } from './worlds.js';
export const GOODS = {
  water: { n: 'Water', base: 5 }, food: { n: 'Food', base: 8 }, ore: { n: 'Ore', base: 10 }, medicine: { n: 'Medicine', base: 19 }, machines: { n: 'Machines', base: 24 }, robots: { n: 'Robots', base: 38 },
  arms: { n: 'Weapons', base: 30, bad: 1 }, dust: { n: 'Stardust', base: 55, bad: 1 },
};
export const KEYS = Object.keys(GOODS);
export const ECON = {
  farm: { n: 'Farm colony', makes: ['water', 'food'], wants: ['machines', 'medicine'] }, mine: { n: 'Mining outpost', makes: ['ore', 'water'], wants: ['food', 'robots'] },
  factory: { n: 'Factory port', makes: ['machines', 'arms'], wants: ['ore', 'food'] }, lab: { n: 'Research hub', makes: ['medicine', 'robots'], wants: ['water', 'ore', 'dust'] },
};
export const LAW = ['Lawless', 'Relaxed', 'Strict'];
export const EVENTS = {
  drought: { n: 'Drought', up: { water: 3 }, t: 'Wells have run dry. Water sells for about three times the usual price.' }, famine: { n: 'Famine', up: { food: 2.6 }, t: 'Harvests failed. Food prices have more than doubled.' }, plague: { n: 'Outbreak', up: { medicine: 2.3 }, t: 'Hospitals are full. Medicine prices have more than doubled.' },
  war: { n: 'Border war', up: { arms: 2.2, ore: 1.7 }, t: 'Fighting has broken out. Weapons and ore are in demand.' }, boom: { n: 'Building boom', up: { machines: 1.7, robots: 1.6 }, t: 'Construction is racing ahead. Machines and robots fetch a premium.' }, glut: { n: 'Bumper crop', up: { food: .5, water: .6 }, t: 'Stores are overflowing. Food and water are going cheap.' },
};
const PLANET = ['mine', 'farm', 'farm', 'factory', 'mine', 'lab', 'factory', 'lab'], STEP = 1.05, step = g => g === 'ore' ? 1.095 : STEP;   // ore gluts fast, so digging alone won't make you rich
export const DRIVE_COST = [0, 0, 110, 300, 700];
// Stations are built in orbit beside planets that have none.
export const hosted = (y, W, p) => y.stations.find(x => { const d = W.hd(x.q, x.b, p.q, p.b); return d <= 4 && y.planets.every(o => o === p || W.hd(x.q, x.b, o.q, o.b) >= d); });
export const sites = (y, W, p, taken = new Set()) => y.cells.filter(([q, b]) => { const k = W.key(q, b), [x, z] = W.hx(q, b); return !y.blocked.has(k) && !y.field.has(k) && !taken.has(k) && W.hd(q, b) > 1 && W.hd(q, b) < W.RAD && Math.hypot(x - p.x, z - p.y) < p.r + 95 && [...y.stations, ...y.gates].every(s => W.hd(q, b, s.q, s.b) > 1); });
export function raise(G, W, [i, q, b, name]) { const y = G[i].sys, [x, z] = W.hx(q, b), st = { q, b, x, y: z, name, orbit: [...y.planets].sort((a, c) => Math.hypot(a.x - x, a.y - z) - a.r - Math.hypot(c.x - x, c.y - z) + c.r)[0] }; y.stations.push(st); open(G[i], st, y.stations.length - 1); st.m.home = true; y.blocked.add(W.key(q, b)); y.docks.add(W.key(q, b)); return st; }
export const raze = (G, W) => G.forEach(s => { const y = s.sys; y.base ??= y.stations.length; for (const x of y.stations.splice(y.base)) { y.blocked.delete(W.key(x.q, x.b)); y.docks.delete(W.key(x.q, x.b)); } });
export const naming = (G, word, kind) => { const used = new Set(G.flatMap(s => s.sys.stations.map(x => x.name))); let n = `${word} ${kind}`; for (let k = 2; used.has(n); k++) n = `${word} ${kind} ${k}`; return n; };
// A rival picks a free planet in the system it's in and builds there.
export function settle(G, W, i, taken, rnd) { const y = G[i].sys, P = y.planets.filter(p => !hosted(y, W, p)); if (!P.length) return null; const p = P[rnd() * P.length | 0], L = sites(y, W, p, taken); if (!L.length) return null; return [i, ...L[rnd() * L.length | 0], naming(G, p.name.split(' ')[1], 'Depot')]; }
export const econOf = type => PLANET[type];
export function open(s, st, j) {   // set up one station's market
    const r = rng(s.seed + j * 77 + 5), p = st.orbit || s.sys.planets[j] || s.sys.planets[0]; let econ = PLANET[p.type]; const first = s.sys.stations[0].m; if (!st.orbit && j && first && first.econ === econ) econ = { farm: 'factory', factory: 'lab', mine: 'farm', lab: 'mine' }[econ];
    if (!st.orbit && j > 1) { const used = s.sys.stations.slice(0, j).map(x => x.m.econ), free = Object.keys(ECON).filter(k => !used.includes(k)); if (free.length) econ = free[r() * free.length | 0]; }
    const E = ECON[econ], m = st.m = { econ, law: s.i ? (r() < .28 ? 0 : r() < .5 ? 1 : 2) : 1, lvl: 1, grow: 0, own: false, k: {}, stock: {}, noise: {}, seen: null }; for (const g of KEYS) { m.k[g] = 0; m.noise[g] = .88 + r() * .24; m.stock[g] = Math.round(roomFor(m, g) * (.6 + r() * .4)); }
}
export function setup(G) { G.forEach(s => s.sys.stations.forEach((st, j) => open(s, st, j))); }
export const roomFor = (m, g) => { const b = { water: 40, food: 36, ore: 30, medicine: 22, machines: 20, robots: 16, arms: 14, dust: 8 }[g]; return Math.round(makes(m, g) ? b * (1 + .35 * (m.lvl - 1)) : wants(m, g) ? 0 : b * .3); };
export const makes = (m, g) => ECON[m.econ].makes.includes(g), wants = (m, g) => ECON[m.econ].wants.includes(g);
// Contraband only changes hands where the law looks away: weapons at relaxed ports, stardust only at lawless ones.
export const legal = (m, g) => m.own || !GOODS[g].bad || m.law === 0 || g === 'arms' && m.law === 1;
export const raw = (m, g, ev) => GOODS[g].base * (makes(m, g) ? .6 : wants(m, g) ? 1.42 : 1) * (GOODS[g].bad && m.law === 0 && !makes(m, g) ? 1.15 : 1) * m.noise[g] * (ev ? EVENTS[ev].up[g] || 1 : 1) * Math.pow(step(g), m.k[g]);
// Rival-owned stations add a small fee to everything they sell.
// `f` is how much this port favours you, from -.15 to .16. Being liked pays on what a port wants and saves on what it makes.
// Both sides of a good move together, so there's never a profit in buying and selling at the same counter.
const tilt = (m, g, f) => !f ? 1 : f > 0 ? wants(m, g) ? 1 + f : makes(m, g) ? 1 - f : 1 : 0;
export const ask = (m, g, ev, f = 0) => Math.max(1, Math.round(raw(m, g, ev) * (m.co != null ? 1.06 : 1) * (tilt(m, g, f) || 1 - f))), bid = (m, g, ev, tech, f = 0) => Math.max(0, Math.floor(raw(m, g, ev) * (m.fl && g === 'food' ? 1.5 : 1) * (m.own || tech?.includes('broker') ? .95 : .9) * (tilt(m, g, f) || 1 + f)));
export const STAND = ['Stranger', 'Known', 'Regular', 'Valued', 'Favourite'], needs = m => 4 + 2 * (m.std || 0);
export function please(m) { if (m.own || (m.std || 0) >= 4) return false; m.sg = (m.sg || 0) + 1; if (m.sg < needs(m)) return false; m.sg = 0; m.std = (m.std || 0) + 1; return true; }
// How much you've made of a system, 0 to 1: your standing at its ports, and how far you've built up your own stations there.
export const develop = y => { const L = y.stations.filter(x => x.m.co == null); return L.length ? L.reduce((s, { m }) => s + (m.own ? Math.min(1, ((m.up?.guns || 0) + (m.up?.police || 0) + (m.up?.trade || 0)) / 6) : (m.std || 0) / 4), 0) / L.length : 0; };
// Going through a gate costs money, less the better you know the system you're leaving. Master it and the gates are free.
export const toll = (y, d) => { const v = develop(y); return v >= .995 ? 0 : Math.round((12 + d) * (1 - .7 * v)); };
export const need = m => 4 + 2 * m.lvl, rent = m => 10 + 5 * m.lvl, income = (m, tech, dev = 0) => Math.round((3 + 1.4 * m.lvl) * (1 + .6 * dev) * (1 + .25 * (m.up?.trade || 0)) * (tech?.includes('charter') ? 1.25 : 1)), price = m => 400 + 120 * (m.lvl - 1), cost = (m, owned) => Math.round(price(m) * (1 + .3 * owned) / 10) * 10;
// Building out a station of your own.
export const BUILD = {
  guns: { n: 'Defence guns', cost: [250, 500, 950], t: ['Hits hostile ships within 2 tiles for 6 each turn.', 'Hits within 3 tiles for 10. Takeovers take longer.', 'Hits within 3 tiles for 16. Rivals won’t try a takeover.'] },
  police: { n: 'Police post', cost: [250, 450, 800], t: ['One more patrol flies in this system, and fewer pirates.', 'Two more patrols, and pirates are rare.', 'Three more patrols, and pirates stay out.'] },
  trade: { n: 'Trade hall', cost: [300, 600, 1100], t: ['Earns a quarter more.', 'Earns half as much again.', 'Earns three quarters more.'] },
};
// The going rate: roughly what a turn of your time is worth, from the best ship you own and what your stations bring in. Jobs, surveys and finds are priced by it.
export const going = (ship, income = 0) => 4 + Math.min(40, .05 * ship) + .10 * income;
export const survey = (n, rate) => Math.round(rate * (4 + .15 * n));   // for the charts of your nth system
export const GUN = [[0, 0], [2, 6], [3, 10], [3, 16]], founding = n => 500 + 350 * n;
export const count = c => KEYS.reduce((s, g) => s + (c[g]?.n || 0), 0);
export function buy(P, m, g, ev, f) { const p = ask(m, g, ev, f); if (!legal(m, g) || m.stock[g] < 1 || P.cr < p || count(P.cargo) >= P.hold) return 0; P.cr -= p; m.stock[g]--; m.k[g]++; const c = P.cargo[g] ||= { n: 0, paid: 0 }; c.n++; c.paid += p; return p; }
export function sell(P, m, g, ev, tech, f, you) {
  const c = P.cargo[g], p = bid(m, g, ev, tech, f); if (!c?.n || !legal(m, g) || !p) return null; const avg = c.paid / c.n; P.cr += p; c.paid -= avg; c.n--; if (!c.n) delete P.cargo[g]; m.stock[g]++; m.k[g]--; let up = you && wants(m, g) ? please(m) : false; if (wants(m, g) && (!you || m.own) && m.lvl < 5 && ++m.grow >= need(m)) { m.grow = 0; m.lvl++; up ||= !!you; } return { p, gain: p - avg, up };
}
// Delivery jobs: a parcel for another station. No money up front, no hold space. Pay follows the travel time.
export function trip(G, W, a, b, mv, rg) {   // rough turns from station a [system, station] to station b
  const leg = (S, x, y) => W.spread(S.sys, [x.q, x.b], new Set()).get(W.key(y.q, y.b))?.c ?? 20, A = G[a[0]].sys.stations[a[1]], B = G[b[0]].sys.stations[b[1]]; if (a[0] === b[0]) return { t: Math.max(1, Math.ceil(leg(G[a[0]], A, B) / mv)), hops: 0 };
  const m = W.reach(G, a[0], rg); if (!m.has(b[0])) return null; let hops = 0; for (let i = b[0]; m.get(i) != null; i = m.get(i)) hops++; const out = Math.min(...G[a[0]].sys.gates.map(g => leg(G[a[0]], A, g))), inn = Math.min(...G[b[0]].sys.gates.map(g => leg(G[b[0]], g, B))); return { t: Math.ceil(out / mv) + Math.ceil(inn / mv) + hops * 1 + (hops - 1) * 2, hops };
}
export function makeJobs(S, G, W, i, j, rg, rnd = Math.random, o = { pay: 1, n: 3 }) {
  const m = G[i].sys.stations[j].m; if (m.ban > S.turn) return m.jobs = []; if (m.jobs && S.turn - m.jobT < 8) return m.jobs = m.jobs.filter(x => x.by > S.turn + 1 && (!o.ok || o.ok(x.to[0]))).slice(0, o.n); const near = []; G.forEach((s, a) => s.sys.stations.forEach((_, b) => { if (a === i && b === j || o.ok && !o.ok(a)) return; const t = trip(G, W, [i, j], [a, b], 3.5, rg); if (t && t.hops <= 2) near.push({ to: [a, b], ...t }); }));
  m.jobs = []; m.jobT = S.turn; while (m.jobs.length < o.n && near.length) { const [x] = near.splice(rnd() * near.length | 0, 1); m.jobs.push({ from: [i, j], to: x.to, hops: x.hops, pay: Math.round((x.t + 1) * (o.rate ?? 6.5) * (.50 + rnd() * .22) * o.pay), by: S.turn + Math.ceil(x.t * 1.7) + 4 }); } return m.jobs;
}
export const eventAt = (S, i) => S.events.find(e => e.i === i)?.k;
export function tick(S, G, rnd = Math.random) {   // one turn everywhere; returns fresh news
  const news = []; let pay = 0; G.forEach(s => s.sys.stations.forEach(({ m }) => { if (m.own && !(S.raid && G[S.raid.at[0]].sys.stations[S.raid.at[1]].m === m)) pay += income(m, S.tech, develop(s.sys)); for (const g of KEYS) { m.k[g] *= .955; if (Math.abs(m.k[g]) < .05) m.k[g] = 0; const cap = roomFor(m, g); if (m.stock[g] < cap) { const q = cap / 14; m.stock[g] = Math.min(cap, m.stock[g] + (q | 0) + (rnd() < q % 1 ? 1 : 0)); } else if (m.stock[g] > cap && rnd() < .35) m.stock[g]--; } }));
  S.events = S.events.filter(e => e.until > S.turn); if (S.events.length < 4 && rnd() < .28) { const free = G.map((_, i) => i).filter(i => !S.events.some(e => e.i === i)), i = free[rnd() * free.length | 0], k = Object.keys(EVENTS).filter(x => x !== 'war')[rnd() * 5 | 0]; S.events.push({ i, k, until: S.turn + 12 + (rnd() * 8 | 0) }); news.push({ i, k }); } S.P.cr += pay; return { news, pay };
}
export const snapshot = (m, ev, turn, tech, f) => ({ turn, bid: Object.fromEntries(KEYS.map(g => [g, legal(m, g) ? bid(m, g, ev, tech, f) : 0])), ask: Object.fromEntries(KEYS.map(g => [g, legal(m, g) && m.stock[g] ? ask(m, g, ev, f) : 0])) });
export function worth(S, G, ships) { return Math.round(S.P.cr + KEYS.reduce((s, g) => s + (S.P.cargo[g]?.n || 0) * GOODS[g].base, 0) + ships[S.P.k].cost * .6 + G.reduce((s, x) => s + x.sys.stations.reduce((a, t) => a + (t.m.own ? price(t.m) : 0), 0), 0)); }
