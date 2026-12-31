// Wormhole gates: one design per faction. `inside` means the ship waits in the middle, which is what opens a beacon gate.
import { M, GATE, lean } from './models.js';
const TAU = Math.PI * 2;
const beacon = M => M(m => { m.hull([[-.95, 0, 0, .10, .10, .10], [-.55, 0, 0, .34, .34, .34], [.35, 0, 0, .30, .30, .30], [.75, 0, 0, .12, .12, .12], [1.05, 0, 0, 0, 0, 0]], 8, { sq: .6, A: 20 }); m.hoop(-.1, .52, .09, 2, { A: 30 }); for (let i = 0; i < 4; i++) { const a = i / 4 * TAU; m.rod([-.1, 0, 0], [-.1, .5 * Math.cos(a), .5 * Math.sin(a)], .05).rod([-.6, .28 * Math.cos(a), .28 * Math.sin(a)], [-1.05, .42 * Math.cos(a), .42 * Math.sin(a)], .035); } });
const scrap = M => M(m => { m.box(-.6, .55, 0, 0, .34, .30, 9).box(-.2, .3, .38, .05, .12, .16, 2).rod([.5, 0, 0], [1.0, .1, .05], .05).rod([-.6, .1, 0], [-1.0, -.12, .1], .04).rod([0, 0, .3], [.05, 0, .75], .03); m.hoop(-.35, .42, .07, 4, { A: 26, a1: .8 }); });
const jaw = s => M(m => { for (let i = 0; i < 5; i++) { const a = (i / 5 * .44 + .03) * s, b = (i / 5 * .44 + .03 + .075) * s; m.torus(1, .15, i % 2 ? 1 : 8, Math.min(a, b), Math.max(a, b), 0, 90).torus(1.0, .175, 2, Math.min(a, b) + .030, Math.max(a, b) - .030, 0, 200); const q = (a + b) / 2 * TAU; m.light(1.2 * Math.cos(q), 1.2 * Math.sin(q), .05, i % 2 ? 'r' : 'a'); } m.torus(.90, .03, 5, s > 0 ? .02 : -.48, s > 0 ? .48 : -.02, 0, 80); });
const nest = M => { const m = M(m => { m.torus(1.04, .060, 8, 0, 1, 0, 76); m.part(1, () => m.torus(.86, .045, 2, 0, 1, 0, 64)); m.part(2, () => m.torus(.70, .040, 8, 0, 1, 0, 56)); m.part(3, () => m.torus(.55, .030, 1, 0, 1, 0, 48)); for (let i = 0; i < 6; i++) m.light(1.12 * Math.cos(i / 6 * TAU), 1.12 * Math.sin(i / 6 * TAU), .04, 'c'); }); return m; };
// `lean` tips a finished model over; for the hoops that must happen after they turn, so it becomes a pose instead.
const tip = (() => { const f = p => { const m = { v: [...p, 0, 0, 0, 0, 0, 0], lights: [] }; lean(m); return m.v.slice(0, 3); }; return [...f([1, 0, 0]), ...f([0, 1, 0]), ...f([0, 0, 1])]; })();
export const GATES = [
  { kind: 'ring', size: GATE.size, pal: GATE.pal, mesh: () => GATE.mesh() },
  { kind: 'beacons', inside: 1, n: 6, size: 5.4, pal: ['e4e7ea', '39424f', 'f27a30'], mesh: () => beacon(M), jig: () => 0 },
  { kind: 'jaws', size: 19.5, pal: ['b4b9c6', '454a5c', 'a82a55'], mesh: () => lean(jaw(1)), mesh2: () => lean(jaw(-1)) },
  { kind: 'beacons', inside: 1, n: 5, size: 5.2, pal: ['a8946c', '5c6a62', 'dda92c'], mesh: () => scrap(M), jig: i => [.0, .22, -.18, .12, -.25][i], broken: 3 },
  { kind: 'nest', size: 19.5, pal: ['e4e8e6', '4f7a7b', '34c4b0'], mesh: () => { const m = nest(M); m.pose = tip; return m; } },
];
export const MOUTH = GATE.mouth;
