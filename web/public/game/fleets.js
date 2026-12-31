// The five factions: who they are, how they build, and what their ships and stations look like.
// Every faction sells the same eight classes. A class sets the job and the proportions; a faction sets the style.
import { M, PAL, SHIPS as BASE, STATION as LINER } from './models.js';
export const CLASS = {   // moves, hold, price and the perk that comes with the job
  scout: { role: 'Scout', moves: 4, hold: 4, cost: 80, size: 13.6, perk: 'Crosses asteroid fields at no extra cost.' },
  courier: { role: 'Courier', moves: 5, hold: 6, cost: 230, size: 17.6, perk: 'The fastest class there is.' },
  freighter: { role: 'Hauler', moves: 2, hold: 22, cost: 460, size: 37.4, perk: 'The biggest hold, and repairs cost half.' },
  miner: { role: 'Miner', moves: 3, hold: 11, cost: 280, size: 23.9, perk: 'Digs 1 extra ore a turn.' },
  smuggler: { role: 'Runner', moves: 4, hold: 6, cost: 340, size: 19.8, perk: 'Pirates and patrols must be 2 tiles closer to notice it.' },
  interceptor: { role: 'Interceptor', moves: 4, hold: 3, cost: 280, size: 15.6, perk: 'Weapons reach 1 tile further if it hasn’t moved this turn.' },
  gunship: { role: 'Gunship', moves: 3, hold: 5, cost: 400, size: 28.1, perk: 'The first hit in each fight does half damage.' },
  flagship: { role: 'Flagship', moves: 2, hold: 14, cost: 1300, size: 46.8, perk: 'Your ships beside it take a quarter less damage.' },
};
export const YARD = Object.keys(CLASS);
export const FACTIONS = [
  { n: 'Aurelian Yards', c: '#ffdc96', pal: PAL.liner, glow: [.42, .74, 1], names: ['Swallow', 'Needle', 'Leviathan', 'Pelican', 'Shade', 'Lancet', 'Halberd', 'Sovereign'], look: 'Sleek white liners with navy inlay and gold trim.', trait: 'Shields hold 15% more, but hulls are 10% lighter.' },
  { n: 'Halcyon Line', c: '#ff9d5c', pal: ['dcdfe3', '2b3240', 'f0702a'], glow: [1, .56, .20], names: ['Heron', 'Comet', 'Albatross', 'Cormorant', 'Wisp', 'Kestrel', 'Osprey', 'Pathfinder'], look: 'Explorers with crossed wings and big round engines.', trait: 'Keeps 1 move after a jump, but the hold is a tenth smaller.' },
  { n: 'Vantor Group', c: '#ff7ac6', pal: ['a9adb8', '3a3d4a', 'c02a5e'], glow: [.50, .62, 1], names: ['Terrier', 'Courser', 'Ox', 'Badger', 'Lynx', 'Mastiff', 'Anvil', 'Citadel'], look: 'Heavy blocks of armour with slab-sided wings.', trait: 'Hulls are 12% tougher, but shields hold 18% less.' },
  { n: 'Korrin Salvage', c: '#d9c24a', pal: ['8d7f62', '4c5a55', 'c9a227'], glow: [1, .80, .30], names: ['Gnat', 'Magpie', 'Mule', 'Grubber', 'Weasel', 'Hornet', 'Crowbar', 'Old King'], look: 'Patched together from whatever was lying around.', trait: 'Holds are 15% bigger, but hulls and fights suffer a little.' },
  { n: 'Orbital Combine', c: '#6fe0d0', pal: ['d4d8d6', '4d6f70', '2fb5a4'], glow: [.36, 1, .86], names: ['Tern', 'Dart', 'Caravel', 'Auger', 'Veil', 'Talon', 'Bulwark', 'Meridian'], look: 'Long spines hung with modules, hoops and dishes.', trait: 'Mends 1 extra hull on turns it isn’t hit, but costs a tenth more.' },
];
export const MOD = [{ sh: 1.15, hp: .9 }, { hop: 1, hold: -.1 }, { hp: 1.12, sh: .82 }, { hold: .15, hp: .97 }, { mend: 1, cost: 1.1 }];

// ---------- parts every style shares ----------
const TAU = Math.PI * 2, mix2 = (a, b, t) => a + (b - a) * t;
const P = {   // width, height, wingspan, engine count and size, guns, and what the job needs
  scout: { w: .13, h: .10, s: .60, n: 2, e: .060, l: .9 }, courier: { w: .105, h: .085, s: .50, n: 2, e: .075, l: 1.08 }, freighter: { w: .33, h: .21, s: .46, n: 3, e: .085, l: .95, pods: 4 }, miner: { w: .23, h: .17, s: .42, n: 2, e: .070, l: .80, pods: 1, drill: 1 },
  smuggler: { w: .19, h: .075, s: .82, n: 2, e: .055, l: .92, flat: 1 }, interceptor: { w: .12, h: .095, s: .78, n: 2, e: .070, l: 1, guns: 1 }, gunship: { w: .25, h: .16, s: .62, n: 2, e: .090, l: .95, guns: 2 }, flagship: { w: .23, h: .15, s: .66, n: 4, e: .066, l: 1.05, guns: 2, decks: 1 },
};
const barrel = (m, x, y, z, l, r = .013) => m.box(x - .09, x + .05, y, z, .038, .034, 4, { pair: 1 }).rod([x, y, z + .004], [x + l, y, z + .004], r).rod([x, -y, z + .004], [x + l, -y, z + .004], r);
const drill = (m, x, w, z = -.03) => { m.hull([[x, 0, z, w * .5, w * .5, w * .5], [x + .10, 0, z, w * .62, w * .62, w * .62], [x + .22, 0, z, w * .34, w * .34, w * .34], [x + .40, 0, z, 0, 0, 0]], 2, { A: 20 }); for (let i = 0; i < 3; i++) m.hoop(x + .06 + i * .09, w * (.62 - i * .15), .016, 4, { z }); for (const s of [1, -1]) m.rod([x - .2, s * w * 1.05, z], [x + .24, s * w * .95, z - .02], .022).rod([x + .24, s * w * .95, z - .02], [x + .38, s * w * .45, z - .02], .015); };
const nav = (m, y, x, z) => m.light(x, y, z, 'nav', 1);

// ---------- Aurelian Yards: the two classes the liners didn't have yet ----------
const liner = {
  miner: () => M(m => { m.hull([[-.82, 0, .02, .17, .12, .10], [-.5, 0, .03, .25, .17, .14], [0, 0, .02, .24, .16, .13], [.38, 0, 0, .15, .10, .09], [.52, 0, -.02, .09, .07, .06]], 0, { sq: .86 }).hull([[-.1, 0, .15, .03, .02, .02], [.04, 0, .16, .10, .08, .04], [.26, 0, .12, .07, .05, .04], [.42, 0, .07, 0, 0, 0]], 3, { A: 16 }).hull([[-.7, .30, -.02, .05, .05, .05], [-.5, .33, -.02, .10, .10, .09], [-.05, .33, -.02, .10, .10, .09], [.16, .30, -.02, .02, .02, .02]], 1, { pair: 1, A: 26, B: 20 }).tail([[-.5, -.8, .14, .02, 0], [-.74, -.92, .30, .004, .03]], .10, 1).engine(-.9, .12, .02, .07, 1); drill(m, .50, .13); nav(m, .43, -.3, .0); m.light(-.3, 0, .22, 'a'); }),
  interceptor: () => M(m => { m.hull([[-.84, 0, 0, .10, .08, .07], [-.45, 0, .02, .15, .12, .08], [.05, 0, .01, .12, .10, .07], [.6, 0, -.01, .055, .045, .035], [1.08, 0, -.03, 0, 0, 0]]).hull([[-.2, 0, .10, .02, .01, .02], [-.04, 0, .12, .07, .07, .04], [.2, 0, .09, .055, .05, .04], [.44, 0, .04, 0, 0, 0]], 3, { A: 18 }).fin([[.1, -.5, .10, 0, .045], [-.25, -.62, .36, .03, .028], [-.55, -.72, .62, .02, .014], [-.42, -.74, .82, -.06, .003]]).tail([[-.4, -.8, .08, .02, 0], [-.7, -.96, .30, .003, .08]], .10, 1).engine(-.92, .09, 0, .066, 1); barrel(m, -.22, .26, .0, .46); nav(m, .8, -.55, -.05); m.light(-.3, 0, .2, 'w'); }),
};
// ---------- Halcyon Line: slim faceted hulls, four crossed wings, oversized round engines ----------
const halcyon = (k, p) => M(m => {
  const { w, h, s, l, e } = p, er = e * 1.55, py = w + er * .75, big = k === 'freighter' || k === 'flagship';
  m.hull([[-.62 * l, 0, .02, w * .7, h * .8, h * .7], [-.3 * l, 0, .03, w, h, h * .8], [.15 * l, 0, .01, w * .86, h * .82, h * .72], [.62 * l, 0, -.01, w * .42, h * .42, h * .42], [1.0 * l, 0, -.03, w * .08, h * .1, h * .1]], 8, { sq: .62, A: 44 });
  m.hull([[-.02 * l, 0, h * .7, .02, .01, .02], [.1 * l, 0, h * .8, w * .5, h * .5, .04], [.34 * l, 0, h * .55, w * .4, h * .34, .04], [.52 * l, 0, h * .3, 0, 0, 0]], 3, { sq: .7, A: 18 });
  for (const z of p.n > 3 || big ? [er * .95, -er * .95] : [0]) { m.hull([[-.94 * l, py, z, er * .98, er * .98, er * .98], [-.78 * l, py, z, er * 1.22, er * 1.22, er * 1.22], [-.42 * l, py, z, er * 1.12, er * 1.12, er * 1.12], [-.12 * l, py, z, er * .55, er * .55, er * .55]], 8, { pair: 1, A: 26, B: 26 }).engine(-.98 * l, py, z, er, 1); for (const sd of [1, -1]) m.hoop(-.80 * l, er * 1.24, .014, 2, { y: sd * py, z }).hoop(-.52 * l, er * 1.2, .012, 4, { y: sd * py, z }); }
  const up = p.flat ? .16 : .34, x0 = -.30 * l, r0 = py + er * .5, S = s - w;
  m.fin([[x0 + .06, x0 - .40, r0, .03, .036], [x0 + .10, x0 - .30, r0 + S * .42, .03 + up, .026], [x0 - .10, x0 - .38, r0 + S * .86, .03 + up * .92, .014], [x0 - .34, x0 - .44, r0 + S * 1.06, .03 + up * .62, .003]], 8).box(x0 - .34, x0 + .02, r0 + S * .42, .03 + up, .026, .022, 2, { pair: 1 });
  m.fin([[x0 - .10, x0 - .46, r0 * .92, -er * .7, .026], [x0 - .30, x0 - .56, r0 + S * .16, -er - .10, .016], [x0 - .50, x0 - .62, r0 + S * .24, -er - .19, .003]], 8);
  if (p.pods) for (let i = 0; i < p.pods; i++) { const x = p.pods > 1 ? -.40 + i * .24 : -.22; m.box(x, x + .20, w * .92, -h * .45, .075, .085, i % 2 ? 1 : 8, { pair: 1 }); }
  if (p.decks) m.box(-.5, .02, 0, h * 1.15, w * .62, .055, 8, { x: 0 }).box(-.42, -.14, 0, h * 1.55, w * .38, .042, 3); if (p.drill) drill(m, .62 * l, .11); else m.rod([.95 * l, 0, -.03], [1.16 * l, 0, -.03], .007);
  if (p.guns) { barrel(m, .24 * l, w * .74, -h * .42, .44); if (p.guns > 1) barrel(m, -.20 * l, py, er * 1.42, .50, .018); } nav(m, r0 + S * 1.05, x0 - .42, .04 + up * .62); m.light(x0 - .68, 0, h * 1.3, 'w');
});
// ---------- Vantor Group: stacked armour blocks, twin prongs, upright slab wings on struts ----------
const vantor = (k, p) => M(m => {
  const { w, h, s, l, e } = p, W = w * 1.12, big = k === 'freighter' || k === 'flagship', sy = Math.max(W + .16, s * .78);
  m.box(-.72 * l, .30 * l, 0, .01, W, h * .86, 8, { w1: W * .82, h1: h * .7 }).box(-.50 * l, .06 * l, 0, h * .82, W * .64, h * .36, 8).box(-.60 * l, -.40 * l, 0, h * 1.0, W * .4, h * .30, 4);
  m.box(.02 * l, .30 * l, 0, h * .62, W * .44, h * .34, 3, { h1: h * .16, z1: h * .42, w1: W * .34 });
  m.box(.10 * l, .86 * l, W * .62, -.02, W * .34, h * .62, 8, { pair: 1, w1: W * .20, h1: h * .34 }).box(.34 * l, .62 * l, W * .62, h * .44, W * .22, h * .14, 2, { pair: 1 });
  for (let i = 0; i < 3; i++) { const x = (-.70 + i * .27) * l, y = W + .05 + (2 - i) * .035; m.box(x, x + .34 * l, y, .02 - i * .012, .060, h * (.86 - i * .13), i === 1 ? 1 : 8, { pair: 1, w1: .045, h1: h * (.62 - i * .12), sq: .3 }).box(x + .02, x + .20 * l, y + .02, h * (.80 - i * .12), .05, .018, 2, { pair: 1 }); }
  m.fin([[-.16 * l, -.66 * l, W + .04, .0, .062], [-.26 * l, -.72 * l, mix2(W, sy, .55), -.02, .052], [-.40 * l, -.80 * l, sy, -.05, .040], [-.46 * l, -.80 * l, sy + .02, -.05, .012]], 8).box(-.82 * l, -.34 * l, sy, -.05, .050, .050, 1, { pair: 1, w1: .03, h1: .03, sq: .4 });
  const ey = big ? [W * .72, W * .24] : [W * .60]; for (const y of ey) m.box(-.90 * l, -.62 * l, y, .0, e * 1.35, e * 1.35, 4, { pair: 1, sq: .5 }).engine(-.96 * l, y, 0, e * 1.08, 1);
  if (p.pods) for (let i = 0; i < p.pods; i++) { const x = p.pods > 1 ? -.58 + i * .26 : -.36; m.box(x, x + .21, W * 1.05, -.02, .10, h * .60, i % 2 ? 2 : 8, { pair: 1 }); }
  if (p.decks) m.box(-.46, -.04, 0, h * 1.5, W * .44, .055, 8).box(-.36, -.14, 0, h * 1.95, W * .28, .045, 3); if (p.drill) drill(m, .46 * l, .14);
  if (p.guns) { barrel(m, -.34 * l, sy, -.02, .62, .017); if (p.guns > 1) barrel(m, .10, W * .3, h * 1.05, .58, .020); } nav(m, sy + .05, -.6 * l, -.05); m.light(-.5 * l, 0, h * 1.35, 'r');
});
// ---------- Korrin Salvage: lopsided, bolted together, no two sides alike ----------
const korrin = (k, p) => M(m => {
  const { w, h, s, l, e } = p, big = k === 'freighter' || k === 'flagship';
  m.hull([[-.80 * l, .02, 0, w * .8, h * .9, h * .9], [-.4 * l, .02, .02, w, h * 1.05, h], [.1 * l, 0, .01, w * .9, h * .9, h * .85], [.42 * l, 0, 0, w * .62, h * .6, h * .6], [.6 * l, 0, -.02, w * .35, h * .35, h * .35]], 9, { sq: .58, A: 40 });
  m.box(-.62 * l, .02 * l, -w - .10, -.01, .09, h * .72, 9).box(-.40 * l, .24 * l, w + .08, .03, .065, h * .52, 9).rod([-.3 * l, -w, .02], [-.3 * l, -w - .1, .02], .03);
  m.box(.16 * l, .44 * l, w * .55, h * .62, .075, .065, 3, { h1: .035, sq: .4 }).rod([.4 * l, -w * .3, 0], [.98 * l, -w * .42, -.02], .020).rod([.4 * l, w * .1, .02], [.84 * l, w * .06, .02], .013).box(.90 * l, 1.0 * l, -w * .42, -.02, .035, .035, 2);
  m.fin([[-.05, -.44, w + .1, .02, .036], [-.22, -.52, w + .1 + (s - w) * .5, .06, .026], [-.40, -.66, w + (s - w) * .95, .13, .006]], 9, 1); m.box(-.62, -.34, -(s * .86), .10, .05, .035, 2).box(-.56, -.30, s * .74, .07, .028, .028, 4);
  m.engine(-.88 * l, w * .5, 0, e * 1.35).engine(-.86 * l, -w * .45, .03, e * .95).engine(-.70 * l, -w - .10, -.01, e * .8); if (big) m.engine(-.84 * l, 0, -h * .5, e * .8);
  if (p.pods) for (let i = 0; i < p.pods; i++) { const x = p.pods > 1 ? -.62 + i * .27 : -.30; m.box(x, x + .22, w + .13, -.02 + (i % 2) * .05, .095, .095, i % 3 === 1 ? 2 : 9).box(x + .04, x + .23, -w - .20, .02 - (i % 2) * .05, .085, .10, i % 2 ? 4 : 9); }
  m.rod([-.5 * l, w * .4, h * .8], [-.56 * l, w * .45, h * .8 + .26], .008).rod([-.42 * l, -w * .3, h * .8], [-.42 * l, -w * .3, h * .8 + .15], .007); for (let i = 0; i < 3; i++) m.hoop((-.58 + i * .3) * l, Math.max(w, h) * .98, .015, 4, { y: .02 });
  if (p.decks) m.box(-.5, -.06, .06, h * 1.2, w * .6, .06, 9).box(-.42, -.22, .1, h * 1.65, w * .34, .05, 3); if (p.drill) drill(m, .52 * l, .13);
  if (p.guns) { barrel(m, .06, w + .10, h * .5, .46, .018); if (p.guns > 1) m.box(.0, .16, 0, h * 1.12, .07, .05, 4).rod([.1, 0, h * 1.15], [.62, 0, h * 1.15], .022); } m.light(-.56 * l, w * .45, h * .8 + .27, 'r').light(-.6, -(s * .9), .12, 'a').light(-.5, s * .8, .1, 'g');
});
// ---------- Orbital Combine: a long spine carrying modules, hoops, radiators and dishes ----------
const combine = (k, p) => M(m => {
  const { w, h, s, l, e } = p, r = Math.max(.045, h * .42), big = k === 'freighter' || k === 'flagship';
  m.rod([-.80 * l, 0, 0], [.62 * l, 0, 0], r * .72, 4).rod([-.7 * l, 0, r * 1.5], [.4 * l, 0, r * 1.5], r * .2).rod([-.7 * l, r * 1.3, -r], [.4 * l, r * 1.3, -r], r * .2).rod([-.7 * l, -r * 1.3, -r], [.4 * l, -r * 1.3, -r], r * .2);
  m.hull([[.40 * l, 0, .0, r * 1.3, r * 1.3, r * 1.3], [.50 * l, 0, .01, w * .92, h * .95, h * .85], [.74 * l, 0, .01, w * .86, h * .86, h * .8], [.92 * l, 0, 0, w * .5, h * .5, h * .5], [1.0 * l, 0, -.01, 0, 0, 0]], 8, { sq: .9, A: 34 }).hull([[.70 * l, 0, h * .55, .02, .01, .01], [.77 * l, 0, h * .60, w * .46, h * .42, .03], [.90 * l, 0, h * .32, w * .3, h * .22, .03], [.97 * l, 0, h * .1, 0, 0, 0]], 3, { A: 14 });
  m.hull([[-.86 * l, 0, 0, w * .6, h * .7, h * .7], [-.76 * l, 0, 0, w * .9, h * .95, h * .95], [-.50 * l, 0, 0, w * .82, h * .85, h * .85], [-.44 * l, 0, 0, r * 1.2, r * 1.2, r * 1.2]], 8, { sq: .8, A: 26 });
  const R = Math.min(.34, w * 1.15 + .10) * (p.flat ? .72 : 1); for (const x of p.decks ? [-.18, .20] : [.04]) { m.hoop(x * l, R, .034, 8, { wide: 1.9 }); for (let i = 0; i < 4; i++) { const a = i * TAU / 4 + .785; m.rod([x * l, 0, 0], [x * l, R * Math.cos(a), R * Math.sin(a)], .013); } }
  m.fin([[-.12 * l, -.30 * l, r, 0, .016], [-.12 * l, -.30 * l, s * .55, 0, .012], [-.14 * l, -.30 * l, s * 1.02, 0, .008]], 1).rod([-.13 * l, s, 0], [-.13 * l, -s, 0], .012); m.box(-.29 * l, -.13 * l, s * .72, 0, .16 * s, .011, 2, { pair: 1 });
  const n = big ? 4 : 2; for (let i = 0; i < n; i++) { const x = (-.42 + i * (.62 / n)) * l, z = i % 2 ? -1 : 1; if (p.pods > 1 || i < 1 || big) m.box(x, x + .17 * l, 0, z * (r + h * .45), w * .5, h * .42, i % 2 ? 1 : 8, { sq: .8 }); }
  if (p.pods) for (let i = 0; i < p.pods; i++) { const x = p.pods > 1 ? -.52 + i * .25 : -.36; m.hull([[x, w * .95, 0, .05, .05, .05], [x + .03, w * .95, 0, .095, .095, .095], [x + .18, w * .95, 0, .095, .095, .095], [x + .21, w * .95, 0, .05, .05, .05]], i % 2 ? 2 : 8, { pair: 1, A: 14, B: 22 }).rod([x + .1, w * .95, 0], [x + .1, -w * .95, 0], .02); }
  for (const y of p.n > 3 || big ? [e * 1.25, e * 3.3] : [e * 1.15]) m.engine(-.95 * l, y, 0, e * .95, 1); m.lathe([[0, .0], [.07, .01], [.10, .035]], 2, 20, [-.62 * l, 0]).rod([-.62 * l, 0, 0], [-.62 * l, 0, h + .10], .008); if (p.drill) drill(m, .86 * l, .12);
  if (p.guns) { barrel(m, .10 * l, R * .98, 0, .52); if (p.guns > 1) barrel(m, .60 * l, w * .78, -h * .40, .42, .018); } nav(m, s, -.13 * l, .02); m.light(-.62 * l, 0, h + .12, 'w').light(.5 * l, 0, h * 1.1, 'a');
});
const KIT = [null, halcyon, vantor, korrin, combine], made = {};
// The full story of one ship: its class, dressed by its faction. Pirates and patrols have a look of their own.
export function ship(k, f = 0) {
  if (!CLASS[k]) return BASE[k]; return made[k + f] ||= (() => { const c = CLASS[k], F = FACTIONS[f], mod = MOD[f]; return { ...c, k, f, name: F.names[YARD.indexOf(k)], cost: Math.round(c.cost * (mod.cost || 1) / 10) * 10, pal: f ? F.pal : BASE[k]?.pal || PAL.liner, glow: F.glow, mod, mesh: f ? () => KIT[f](k, P[k]) : BASE[k]?.mesh || liner[k] }; })();
}

// ---------- stations ----------
const wheel = m => { m.step([[0, .70], [.07, .68], [.09, .50], [.20, .46], [.24, .30], [.16, .24], [.16, -.30], [.26, -.36], [.26, -.52], [.10, -.60], [.05, -.86], [0, -.88]], 7, 36).torus(.92, .085, 8, 0, 1, .06, 72).torus(.92, .10, 2, .02, .06, .06, 200).torus(.92, .10, 2, .52, .56, .06, 200).torus(.50, .040, 4, 0, 1, .06, 48); for (let i = 0; i < 6; i++) { const a = i * TAU / 6, c = Math.cos(a), s = Math.sin(a); m.rod([.14 * c, .14 * s, .06], [.9 * c, .9 * s, .06], .030, i % 2 ? 8 : 4).light(1.02 * c, 1.02 * s, .06, i % 2 ? 'a' : 'w'); } for (const s of [1, -1]) m.box(-.2, .2, s * .34, -.42, .12, .05, 2); m.light(0, 0, .74, 'r'); };
const fort = m => { m.box(-.62, .62, 0, -.02, .62, .13, 8, { sq: .2 }).box(-.42, .42, 0, .18, .42, .10, 8, { sq: .2 }).box(-.24, .24, 0, .38, .24, .12, 1, { sq: .25 }).box(-.12, .12, 0, .58, .12, .10, 3, { sq: .3 }).box(-.40, .40, 0, -.24, .38, .11, 4, { sq: .25 }).box(-.2, .2, 0, -.46, .2, .14, 8, { sq: .3 }); for (const x of [1, -1]) for (const y of [1, -1]) { m.box(x * .80 - .17, x * .80 + .17, y * .78, .0, .17, .20, 8, { sq: .22 }).box(x * .80 - .09, x * .80 + .09, y * .78, .24, .09, .06, 2).rod([x * .5, y * .5, 0], [x * .8, y * .78, 0], .05).light(x * .8, y * .78, .34, 'r'); } m.rod([0, 0, .66], [0, 0, 1.0], .014).light(0, 0, 1.02, 'w'); };
const heap = m => { m.hull([[-.62, 0, 0, .20, .22, .22], [-.5, 0, 0, .30, .32, .30], [.2, 0, 0, .30, .32, .30], [.34, 0, 0, .18, .20, .20]], 9, { sq: .8, A: 26 }); const B = [[.45, .85, .22, .10, .14, .12], [.1, .5, .52, -.06, .13, .13], [-.5, -.1, .50, .12, .13, .10], [-.9, -.62, -.14, .16, .16, .12], [-.38, .1, -.50, -.04, .15, .14], [.26, .66, -.42, .14, .12, .11], [-.3, .02, .05, .42, .16, .10], [.5, .74, -.08, -.18, .12, .10]]; B.forEach(([a, b, y, z, w, h], i) => m.box(a, b, y, z, w, h, i % 3 === 1 ? 2 : i % 4 === 3 ? 4 : 9).rod([0, 0, 0], [(a + b) / 2, y, z], .030)); m.torus(.62, .028, 4, .05, .62, .02, 60).rod([-.1, .1, .4], [-.16, .12, .95], .014).rod([.1, -.05, .4], [.1, -.05, .75], .010).lathe([[0, .52], [.14, .54], [.20, .60]], 2, 22, [.30, .10]); m.light(-.16, .12, .97, 'r').light(.85, .22, .12, 'a').light(-.9, -.14, .2, 'a').light(.66, -.42, .2, 'w'); };
const spine = m => { m.rod([-1.05, 0, 0], [1.02, 0, 0], .045, 4); m.hull([[-.70, 0, 0, .10, .10, .10], [-.62, 0, 0, .17, .17, .17], [-.22, 0, 0, .17, .17, .17], [-.12, 0, 0, .12, .12, .12]], 8, { A: 24 }).hull([[-.02, 0, 0, .11, .11, .11], [.05, 0, 0, .15, .15, .15], [.44, 0, 0, .13, .13, .13], [.52, 0, 0, .07, .07, .07]], 1, { A: 22 }).hull([[.60, 0, 0, .05, .05, .05], [.68, 0, 0, .15, .15, .15], [.80, 0, 0, .13, .13, .13], [.90, 0, 0, 0, 0, 0]], 3, { A: 18 });
  for (const [x, R, r] of [[-.42, .74, .062], [.56, .44, .042]]) { m.hoop(x, R, r, 8, { wide: 1.7, A: 64 }).hoop(x, R + r * .9, .012, 2, { A: 64 }); for (let i = 0; i < 4; i++) { const a = i * TAU / 4 + .4; m.rod([x, 0, 0], [x, R * Math.cos(a), R * Math.sin(a)], .026, i % 2 ? 8 : 4); } } for (let i = 0; i < 4; i++) { const a = i * TAU / 4 + .785, y = .19 * Math.cos(a), z = .19 * Math.sin(a); m.hull([[.02, y, z, .03, .03, .03], [.05, y, z, .055, .055, .055], [.36, y, z, .055, .055, .055], [.39, y, z, .03, .03, .03]], i % 2 ? 2 : 8, { A: 12, B: 16 }); }
  m.box(-1.0, -.80, .26, 0, .20, .010, 2, { pair: 1 }).rod([-.9, .46, 0], [-.9, -.46, 0], .012).lathe([[0, .10], [.09, .115], [.14, .16]], 2, 22, [.98, 0]); m.light(1.06, 0, .1, 'r').light(-1.06, 0, .02, 'w').light(-.42, 0, .84, 'a').light(.56, 0, .52, 'w'); };
// Long stations lie at an angle, so you see their hoops.
const askew = m => { const t = -.62, c = Math.cos(t), s = Math.sin(t); for (let i = 0; i < m.v.length; i += 9) for (const o of [0, 3]) { const x = m.v[i + o], y = m.v[i + o + 1]; m.v[i + o] = x * c - y * s; m.v[i + o + 1] = x * s + y * c; } m.lights = m.lights.map(([x, y, z, k]) => [x * c - y * s, x * s + y * c, z, k]); return m; };
export const STATIONS = [LINER, { size: 31, pal: FACTIONS[1].pal, mesh: () => M(wheel) }, { size: 31, pal: FACTIONS[2].pal, mesh: () => M(fort) }, { size: 33, pal: FACTIONS[3].pal, mesh: () => M(heap) }, { size: 35, pal: FACTIONS[4].pal, mesh: () => askew(M(spine)) }];
