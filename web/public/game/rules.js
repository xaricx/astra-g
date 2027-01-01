// Combat, equipment and technology. No drawing here, so tests can run it too.
export const BASE = {   // hull, armour, weapon slots
  scout: [14, 1, 1], courier: [12, .5, 1], freighter: [30, 2, 2], miner: [20, 1.5, 1], smuggler: [13, 1, 1], interceptor: [22, 2, 2], gunship: [28, 2.5, 3], flagship: [42, 3.5, 4], pirate: [14, .5, 2], base: [46, 2, 2], patrol: [22, 2, 2], cutter: [16, 1, 1], warden: [38, 3, 3],
};
// vs: how much of its damage gets through against shields, and against bare hull
export const WEAPONS = {
  laser: { n: 'Pulse laser', dmg: 5, rng: 1, vs: [1, 1], cost: 20, t: 'Reliable against anything.' },
  rail: { n: 'Railgun', dmg: 6, rng: 2, vs: [.5, 1.25], cost: 70, tech: 'rail', t: 'Tears up hulls. Weak against shields.' },
  ion: { n: 'Ion cannon', dmg: 7, rng: 1, vs: [2, .4], cost: 90, tech: 'ion', t: 'Strips shields fast. A ship with none left can’t move next turn.' },
  missile: { n: 'Missiles', dmg: 11, rng: 3, vs: [.8, 1], cost: 140, tech: 'missile', slow: 1, t: 'Long range. Fires every other turn, never in return fire.' },
  plasma: { n: 'Plasma lance', dmg: 14, rng: 1, vs: [1, 1.1], cost: 240, tech: 'plasma', t: 'Devastating up close.' },
};
export const SHIELDS = { deflector: { n: 'Deflector', cap: 8, regen: 2, cost: 80, tech: 'deflector' }, barrier: { n: 'Barrier', cap: 16, regen: 4, cost: 190, tech: 'barrier' }, aegis: { n: 'Aegis', cap: 28, regen: 7, cost: 420, tech: 'aegis' } };
export const TECH = {
  drive2: { n: 'Drive 2', br: 0, tier: 1, at: [180, 200], cost: 80, t: 'Jump 13 light years.' }, drive3: { n: 'Drive 3', br: 0, tier: 2, at: [180, 149], cost: 750, from: 'drive2', t: 'Jump 18 light years. All ships move 1 further.' }, drive4: { n: 'Drive 4', br: 0, tier: 3, at: [180, 98], cost: 6500, from: 'drive3', t: 'Jump 26 light years.' },
  warp1: { n: 'Warp engine', br: 0, tier: 4, at: [180, 48], cost: 14000, from: 'drive4', t: 'Jump without a gate, 10 light years.' }, warp2: { n: 'Warp engine 2', br: 0, tier: 5, at: [122, 34], cost: 14500, from: 'warp1', t: 'Warp 14 light years.' }, warp3: { n: 'Warp engine 3', br: 0, tier: 6, at: [62, 34], cost: 23500, from: 'warp2', t: 'Warp 19 light years.' },
  rail: { n: 'Railguns', br: 1, tier: 1, at: [252, 226], cost: 70, t: 'Fit railguns: range 2, strong against hulls. Unlocks gunships.' }, ion: { n: 'Ion cannons', br: 1, tier: 2, side: -1, at: [254, 150], cost: 600, from: 'rail', t: 'Fit ion cannons: double damage to shields, and they can stop a ship moving.' }, missile: { n: 'Missiles', br: 1, tier: 2, side: 1, at: [326, 190], cost: 750, from: 'rail', t: 'Fit missiles: heavy damage at range 3, every other turn.' }, plasma: { n: 'Plasma lances', br: 1, tier: 3, side: -1, at: [262, 76], cost: 5500, from: 'ion', t: 'Fit plasma lances: the hardest-hitting weapon, at close range.' }, capital: { n: 'Capital yards', br: 1, tier: 3, side: 1, at: [328, 112], cost: 6000, from: 'missile', t: 'Unlocks flagships, with 4 weapon slots.' },
  deflector: { n: 'Deflector shields', br: 2, tier: 1, at: [108, 226], cost: 70, t: 'Fit deflectors: soak up 8 damage, regain 2 a turn.' }, barrier: { n: 'Barrier shields', br: 2, tier: 2, side: -1, at: [106, 150], cost: 700, from: 'deflector', t: 'Fit barriers: soak up 16 damage, regain 4 a turn.' }, drones: { n: 'Repair crew', br: 2, tier: 2, side: 1, at: [34, 190], cost: 650, from: 'deflector', t: 'Ships repair 3 hull a turn anywhere.' }, aegis: { n: 'Aegis shields', br: 2, tier: 3, side: -1, at: [98, 76], cost: 6000, from: 'barrier', t: 'Fit an Aegis: soak up 28 damage, regain 7 a turn.' }, cloak: { n: 'Hidden holds', br: 2, tier: 3, side: 1, at: [32, 112], cost: 5000, from: 'drones', t: 'Patrol scans usually miss your contraband.' },
  racks: { n: 'Cargo racks', br: 3, tier: 1, at: [258, 298], cost: 60, t: 'Every ship holds 2 more crates.' }, broker: { n: 'Broker network', br: 3, tier: 2, at: [328, 276], cost: 650, from: 'racks', t: 'Better selling prices at every station.' }, charter: { n: 'Trade charter', br: 4, tier: 3, at: [272, 366], cost: 5500, from: 'outpost', t: 'Your stations earn a quarter more.' },
  scan1: { n: 'Ship scanner', br: 6, tier: 1, at: [102, 288], cost: 60, t: 'See the hull and shield of other ships. Anyone who’ll attack you is marked in red.' }, scan2: { n: 'Weapons scanner', br: 6, tier: 2, at: [36, 256], cost: 500, from: 'scan1', t: 'See their weapons and reach, and what an attack would do.' }, scan3: { n: 'Deep scanner', br: 6, tier: 3, at: [32, 320], cost: 3500, from: 'scan2', t: 'See their cargo and where they’re heading.' },
  outpost: { n: 'Station charter', br: 4, tier: 1, at: [180, 346], cost: 90, t: 'Build a station beside a planet. Every station you build lets you fly one more ship.' }, network: { n: 'Colony network', br: 4, tier: 2, at: [98, 352], cost: 900, from: 'outpost', t: 'Build up to 3 stations, for a fleet of up to 4 ships.' }, dominion: { n: 'Dominion', br: 4, tier: 3, at: [34, 384], cost: 8000, from: 'network', t: 'Build up to 5 stations, for a fleet of up to 6 ships.' },
  turrets: { n: 'Station guns', br: 5, tier: 1, at: [122, 428], cost: 110, from: 'outpost', t: 'Stations you build can mount guns: they hit hostile ships within 2 tiles for 6 each turn.' }, batteries: { n: 'Gun batteries', br: 5, tier: 2, side: -1, at: [66, 486], cost: 850, from: 'turrets', t: 'Level 2 station guns: 10 damage within 3 tiles. Takeovers take longer.' }, garrison: { n: 'Police posts', br: 5, tier: 2, side: 1, at: [238, 434], cost: 750, from: 'outpost', t: 'Your stations can host police: more patrols, fewer pirates.' }, fortress: { n: 'Fortress', br: 5, tier: 3, side: -1, at: [130, 524], cost: 6000, from: 'batteries', t: 'Level 3 station guns: 16 damage within 3 tiles. Rivals won’t try a takeover.' }, precinct: { n: 'Precinct', br: 5, tier: 3, side: 1, at: [296, 506], cost: 5000, from: 'garrison', t: 'Level 3 police: three more patrols, and pirates stay out.' },
  esc: { n: 'Escort drone', br: 7, tier: 1, cost: 160, t: 'A small drone circles each of your ships and joins every attack within 2 tiles: 1 damage, and it never misses.' }, dwing: { n: 'Drone wing', br: 7, tier: 2, cost: 1100, from: 'esc', t: 'Three drones a ship, for 2 damage.' }, swarm: { n: 'Drone swarm', br: 7, tier: 3, cost: 8000, from: 'dwing', t: 'A cloud of drones around every ship, for 4 damage.' },
  path: { n: 'Pathfinder', br: 7, tier: 1, cost: 150, t: 'Arrows at the edge of the screen point to places you can’t see.' }, grab: { n: 'Tractor beam', br: 7, tier: 1, cost: 180, t: 'Pull in drifting crates and wreckage from up to 3 tiles away.' }, apilot: { n: 'Autopilot', br: 7, tier: 1, cost: 300, t: 'Unlocks Auto: ships fly their courses by themselves.' }, amine: { n: 'Auto-mine', br: 7, tier: 1, cost: 200, from: 'apilot', t: 'Your ship keeps digging, field after field, until the hold is full.' }, arep: { n: 'Auto-repair', br: 7, tier: 2, cost: 500, from: 'amine', t: 'Pays for repairs by itself whenever you dock.' }, afight: { n: 'Auto-fight', br: 7, tier: 3, cost: 3500, from: 'arep', t: 'Keeps attacking, and stops while you can still get away.' },
  insure: { n: 'Insurance', br: 3, tier: 2, cost: 900, from: 'broker', t: 'Buy a policy at any port. Lose your last ship and you’re rescued instead of finished.' },
};
// Skills are bought with skill points, which you earn by doing things. Three levels each, in order.
// From the second level on, a skill says what it adds and what that makes in all.
const more = (l, n, what, per = '%') => l === 1 ? `${n}${per} ${what}.` : `Another ${n}${per} ${what}, for a total of ${l * n}${per}.`;
const TR = { pi: ['Piloting', l => more(l, 6, 'off an enemy’s chance to hit you') + ' Works for every ship you own.', ['You’ve learned to keep moving.', 'You know where the shot is going before they do.', 'Your ships weave through fire that would hit anyone else.']], gu: ['Gunnery', l => more(l, 6, 'on your chance to hit') + ' Works with every weapon.', ['Lead the target. It helps.', 'Your crews fire together, on your word.', 'You rarely miss, even against aces.']], en: ['Engineering', l => `${more(l, 7, 'off the damage of every hit you take')} ${l === 1 ? 'Shields regain 1 more a turn.' : `Shields regain another 1 a turn, for a total of ${l} more.`}`, ['You know which panels matter.', 'Power goes where the next hit is coming.', 'Your ships shrug off things that should have killed them.']], tr: ['Trading', l => more(l, 2, 'on prices, buying and selling') + ' Works at every port.', ['You’ve stopped taking the first offer.', 'You know what it cost them, and they know you know.', 'Ports save their best goods for you.']], di: ['Diplomacy', l => l === 1 ? 'Standing grows 15% faster and falls 10% slower. Fines cost 15% less.' : `Standing grows another 15% faster, for a total of ${l * 15}%. It falls another 10% slower, for a total of ${l * 10}%. Fines cost another 15% less, for a total of ${l * 15}%.`, ['You remember names.', 'A quiet word goes further than a bribe.', 'People you’ve robbed still ask after your family.']] };
export const SKILLS = Object.fromEntries(Object.entries(TR).flatMap(([k, [n, t, L]]) => [1, 2, 3].map(l => [k + l, { n: `${n} ${['I', 'II', 'III'][l - 1]}`, tr: k, lv: l, from: l > 1 ? k + (l - 1) : null, t: t(l), story: L[l - 1] }])));
export const lv = (sk, k) => [1, 2, 3].filter(l => sk?.includes(k + l)).length, openS = (sk, k) => !sk.includes(k) && (!SKILLS[k].from || sk.includes(SKILLS[k].from));
// Special items: a ship carries one. Each turns up in its own way, and the same one can be found again only if you lose it.
export const ITEMS = {
  cloakd: { n: 'Cloaking device', cool: 12, act: 'Cloak', t: 'Vanish for 3 turns. Nobody can see you, chase you or fire on you. Firing gives you away.', at: 'Somebody has one. Ask around the ports once you’ve won a few fights.' },
  tractor: { n: 'Heavy tractor beam', cool: 5, act: 'Pull it in', t: 'Drags a hostile ship from up to 4 tiles away to right beside you.', at: 'Wrecks sometimes hold more than cargo.' },
  anchor: { n: 'Gravity anchor', cool: 8, act: 'Pin it', t: 'Holds a hostile ship where it is for 2 turns, from up to 4 tiles away.', at: 'Pirate stations use them to hold their catch.' },
  decoy: { n: 'Decoy', cool: 8, act: 'Launch the decoy', t: 'For 2 turns, only one shot in four finds you.', at: 'The best pirates carry them.' },
  seal: { n: 'Diplomatic seal', cool: 0, t: 'Police never search the ship that carries it.', at: 'A gift from your first ally.' },
};
export const WING = { esc: [1, 1], dwing: [3, 2], swarm: [9, 4] };   // drones a ship, damage together
export const OLD = { lasers: 'rail', guns: 'missile', plating: 'deflector', wing: 'outpost', squadron: 'network', armada: 'dominion' };   // names used by earlier saves
export const FIT = { guns: ['turrets', 'batteries', 'fortress'], police: ['garrison', 'garrison', 'precinct'] };   // tech each station part needs
export const NEEDS = { gunship: 'rail', flagship: 'capital' };
export const drive = t => 1 + ['drive2', 'drive3', 'drive4'].filter(x => t.includes(x)).length, built = t => t.includes('dominion') ? 5 : t.includes('network') ? 3 : t.includes('outpost') ? 1 : 0;
export const open = (t, k) => !t.includes(k) && (!TECH[k].from || t.includes(TECH[k].from));
export const stock = k => Array(BASE[k][2]).fill('laser');            // what a new ship comes with
// What the other ships carry. Pirates and rivals arm up as the game goes on.
export function outfit(k, turn, ace, luck = 0) { const late = turn > 60, mid = turn > 30, end = turn > 130, gunner = luck * 100 % 2 >= 1; if (k === 'pirate') return { w: ace || end ? ['rail', end ? 'rail' : 'laser'] : mid && gunner ? ['rail'] : late ? ['laser', 'laser'] : ['laser'], sh: ace || end ? 'barrier' : late || mid && !gunner ? 'deflector' : null }; if (k === 'base') return { w: ['rail', late ? 'missile' : 'laser'], sh: late ? 'barrier' : 'deflector' }; if (k === 'cutter') return { w: [late ? 'rail' : 'laser'], sh: late ? 'deflector' : null }; if (k === 'warden') return { w: ['rail', 'ion', mid ? 'missile' : 'laser'], sh: 'barrier' }; if (k === 'patrol') return { w: ['rail', 'ion'], sh: 'deflector' }; if (k === 'gunship') return { w: end ? ['plasma', 'rail', 'ion'] : late ? ['rail', 'rail', 'ion'] : ['rail', 'laser'], sh: end ? 'aegis' : late ? 'barrier' : mid ? 'deflector' : null }; if (k === 'flagship') return { w: ['laser', 'laser', 'rail'], sh: 'barrier' }; if (k === 'interceptor') return { w: ['laser', 'laser'], sh: null }; return { w: ['laser'], sh: null }; }
export function stats(ship, o, tech) { const [hp, def, slot] = BASE[o.k], h = x => tech?.includes(x) ? 1 : 0, s = SHIELDS[o.sh]; const F = ship.mod || {}, more = F.hold ? Math.sign(F.hold) * Math.max(1, Math.round(Math.abs(F.hold) * ship.hold)) : 0; return { max: Math.round(hp * (F.hp || 1)) + (o.ace ? 6 : 0), def, slot, smax: Math.round((s?.cap || 0) * (F.sh || 1)), regen: s?.regen || 0, moves: ship.moves + h('drive3'), hold: ship.hold + more + 2 * h('racks') }; }
export const ready = (o, turn, back) => (o.w || []).filter(w => !WEAPONS[w].slow || !back && !(o.rel > turn)), reach = (o, turn) => { const L = ready(o, turn); return L.length ? Math.max(...L.map(w => WEAPONS[w].rng)) + (o.far || 0) : 0; };   // far: an interceptor that held still
// How likely a shot is to land: 75%, moved by the shooter's gunnery and the target's piloting, and never certain either way.
export const chance = (a, d) => d.lure ? .25 : Math.max(.4, Math.min(.95, .75 + .06 * ((a.gu || 0) - (d.pi || 0)) + (d.k === 'base' ? .1 : 0)));
// fresh: a gunship's first hit in a fight. guard: beside a flagship.
// One ship fires everything it has in range. Shields soak damage first. No dice.
// Without a roll, every shot lands: that's the worst case. With one, each weapon rolls for itself. What a hit does is never random.
export function volley(a, A, d, D, dist, cover, turn, back, roll) {
  let s = d.sp || 0, h = d.hp, stun = false; const s0 = s, used = [], hits = [], ch = chance(a, d); for (const k of ready(a, turn, back)) { const w = WEAPONS[k]; if (w.rng + (a.far || 0) < dist || h <= 0) continue; used.push(k); const ok = !roll || roll() < ch; hits.push(ok); if (!ok) continue; const x = w.dmg * 1.2 * (.5 + .5 * a.hp / A.max) * 5 / (5 + D.def) * (cover ? .7 : 1) * (back ? .6 : 1) * (d.fresh ? .5 : 1) * (d.guard ? .75 : 1) * (1 - .07 * (d.en || 0)); const xs = x * w.vs[0]; if (xs <= s) s -= xs; else { h -= (s > 0 ? (xs - s) / w.vs[0] : x) * w.vs[1]; s = 0; } if (k === 'ion' && s <= 0) stun = true; }
  const dr = used.length && a.dr && dist <= 2 && h > 0 ? a.dr : 0; if (dr) { const q = Math.min(s, dr); s -= q; h -= dr - q; }
  const on = hits.some(Boolean) || dr, sh = on ? Math.min(s0, Math.round(s0 - s)) : 0, dmg = on ? Math.min(d.hp, Math.max(sh ? 0 : 1, Math.round(d.hp - h))) : 0; return { sh, dmg, kill: dmg >= d.hp, stun: stun && dmg < d.hp, used, hits, ch, dr };
}
export function forecast(a, A, d, D, dist, cover, turn, roll) { const f = volley(a, A, d, D, dist, cover, turn, false, roll), after = { ...d, hp: d.hp - f.dmg, sp: (d.sp || 0) - f.sh }, b = f.kill ? { sh: 0, dmg: 0, used: [], hits: [] } : volley(after, D, a, A, dist, false, turn, true, roll); return { ...f, back: b.dmg, bsh: b.sh, bused: b.used, bhits: b.hits, bch: b.ch, bdr: b.dr, dies: b.dmg >= a.hp }; }

export const mend = t => { for (const k of [...t]) for (let p = TECH[k]?.from; p; p = TECH[p].from) if (!t.includes(p)) t.push(p); return t; };

// The full story of each technology, shown when you tap it.
export const WARP = [0, 10, 14, 19], warpOf = t => WARP[['warp1', 'warp2', 'warp3'].filter(x => t.includes(x)).length];
export const STORY = {
  warp1: 'Leave from wherever you are, even a port, with no gate and no toll. Your first engine only reaches 10 light years, and it burns a whole turn’s moves and some credits for fuel. You come out in open space, away from the gates.',
  warp2: 'Widens your warp circle to 14 light years.',
  warp3: 'Widens your warp circle to 19 light years. Some say an old drive is still out there that can reach any star at all, but no laboratory can build one.',
  drive2: 'A stronger jump drive for your whole fleet. Gates can throw you further, so more stars come within one jump and long trips need fewer stops.',
  drive3: 'Longer jumps again, and better engines: every ship you own moves 1 tile further each turn, for the rest of the game.',
  drive4: 'The longest gate jumps there are. From most places you can cross to the far side of a faction’s space in a single hop.',
  rail: 'Two long rails throw a metal slug. It reaches 2 tiles, so you can hit a laser ship before it can answer. Slugs tear up bare hull but do half damage to shields. Buy them at any port under Outfit. Also lets shipyards sell you gunships.',
  ion: 'Drains shields at double strength but barely scratches hull. Once a target’s shield is gone, a hit knocks out its engines and it can’t move next turn. Best paired with a weapon that hurts hulls.',
  missile: 'Heavy damage from 3 tiles away, further than anything else. The launcher needs a turn to reload, and missiles never fire back when you’re attacked.',
  plasma: 'The hardest-hitting weapon in the game, strong against both shield and hull. It only reaches 1 tile, so it suits tough ships that can get close.',
  capital: 'Shipyards will sell you flagships: 4 weapon slots, the thickest hull, and a big hold. Your other ships take a quarter less damage while they’re beside one.',
  deflector: 'The first shield. It soaks damage before your hull is touched and recharges a little every turn, or fully at any port. Buy one for each ship under Outfit.',
  barrier: 'Twice the shield of a deflector, and it recharges twice as fast. Trading in the old one refunds half its price.',
  aegis: 'The strongest shield. A tough ship carrying one can sit in a pirate’s fire for several turns.',
  drones: 'A crew that patches your ships while you fly. Every ship mends 3 hull a turn wherever it is, on top of what it mends already, so you need fewer stops for repairs.',
  esc: 'It isn’t much to look at. But it never misses, never tires, and it’s always on your side.',
  dwing: 'Three of them keep better company. They swing out ahead of your ship when it attacks.',
  swarm: 'Nobody counts them any more. The cloud thins out as your hull does, and fills in again as you mend.',
  grab: 'Crates drift through most systems, and every ship that’s destroyed leaves a wreck with something still in it. Tap one and your ship flies over, if it has to, and pulls it into the hold. It uses no moves.',
  path: 'Small arrows show which way to go, and how many tiles, for stations, gates, missions and unknown signals that are off the screen. Tap one to plot a course there.',
  apilot: 'Switch Auto on beside End turn, and your ship flies its whole course by itself, jumps included. It hands back to you whenever something needs a decision.',
  amine: 'Start it at any asteroid field. Your ship digs, moves on to the next field, and stops when it’s full.',
  arep: 'Your ships pay for their own repairs when they dock, and always leave you 20 credits. You can switch it off in Preferences.',
  afight: 'Pick a target and your ship does the rest, turn after turn. Before each round it assumes every enemy shot will hit, and hands back to you if you might not survive that.',
  insure: 'With a policy, losing your last ship puts you in a new scout at the nearest friendly port, with your credits and what you know. Cargo isn’t covered. Every claim makes the next policy dearer.',
  cloak: 'Hidden compartments. Four times out of five, a patrol that would have caught you with contraband notices nothing.',
  racks: 'Every ship you own holds 2 more crates, including ships you buy later. The smaller the ship, the bigger the difference.',
  broker: 'Your brokers get you closer to the full price. Everything you sell, at every port, pays about 6% more.',
  scan1: 'Without a scanner you only see a ship’s type, its faction, and roughly how strong it is. This shows its exact hull and shield, and how much damage it has taken. Ships that will attack you get a red sight, so you can tell them from the ones just passing.',
  scan2: 'Shows which weapons a ship carries and how far they reach, draws the tiles it can threaten, and tells you before you attack how much you’ll deal and take.',
  scan3: 'Looks inside. You see what a ship is carrying and which port or gate it’s heading for, so you know what you’d salvage, and where to wait for it.',
  outpost: 'Build your first station beside a planet that has none. It earns credits every turn, repairs your ships for free, keeps patrols off you in that system, and lets you fly one more ship.',
  network: 'Raises your limit to 3 stations, which also means a fleet of up to 4 ships. Stations in the same system help you master it.',
  dominion: 'Raises your limit to 5 stations and 6 ships.',
  charter: 'Every station you’ve built earns a quarter more, on top of what its trade hall brings in.',
  turrets: 'Dock at a station you built and choose Manage to mount guns. Each turn they hit one hostile ship within 2 tiles.',
  batteries: 'Lets you upgrade station guns to level 2: more damage, longer reach, and rivals need longer to take the station over.',
  fortress: 'Lets you upgrade station guns to level 3. Rivals won’t even try to take a station defended like this.',
  garrison: 'Dock at a station you built and choose Manage to add a police post. Each level brings another patrol to the system and keeps pirates down.',
  precinct: 'Lets you upgrade police posts to level 3. Three patrols fly in the system and pirates stay out of it altogether.',
};

// Knowledge is spread around the galaxy: the better the technology, the more systems you need to have seen before anyone can build it for you.
const SEEN = [0, 0, 4, 10, 14, 17, 20];
export const scouted = (k, n = 24) => Math.round(SEEN[TECH[k].tier] * n / 24);
