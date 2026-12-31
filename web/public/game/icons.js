// Technology and equipment icons: one colour, solid shapes with a lighter second tone for depth. Drawn on a 48 by 48 sheet.
const s = d => `<path d="${d}" fill="currentColor" fill-rule="evenodd"/>`, h = d => `<path d="${d}" fill="currentColor" fill-rule="evenodd" opacity=".5"/>`, l = (d, w = 3, o = 1) => `<path d="${d}" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`, g = (t, x) => `<g transform="${t}">${x}</g>`;
const c = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`, SH = 'M24 3l17 6v13c0 11-7 18.500-17 23C14 40.500 7 33 7 22V9z', star = (x, y, r, q = r * .42) => 'M' + Array.from({ length: 10 }, (_, i) => { const a = i / 10 * 6.2832 - 1.5708, z = i % 2 ? q : r; return `${(x + Math.cos(a) * z).toFixed(1)} ${(y + Math.sin(a) * z).toFixed(1)}`; }).join('L') + 'z';
const engine = s('M27 14h12a4 4 0 0 1 4 4v12a4 4 0 0 1-4 4H27zM31 18v12h2.500V18zM36.500 18v12H39V18z') + h('M25 16.500L16 11v26l9-5.500z') + s('M13.500 17C8 18.500 5 21.500 3 24c2 2.500 5 5.500 10.500 7z');
const shieldRim = SH + 'M24 7.500L11 12v10c0 8.500 5 14.500 13 18.500C32 36.500 37 30.500 37 22V12z';
export const ICO = {
  none: l('M13 24h22', 5, .6),
  laser: s('M4 30l9-9 14 14-9 9a3 3 0 0 1-4 0L4 34a3 3 0 0 1 0-4z') + h('M15 19l5-5 14 14-5 5z') + l('M29 19L43 5', 4.500) + l('M31 7l2 4M41 17l-4-2', 3, .6),
  rail: s('M3 17h14v14H3zM7 21v6h6v-6z') + s('M17 15h28v5H17zM17 28h28v5H17z') + h('M21 11h4v26h-4zM30 11h4v26h-4z') + s('M23 22.500h13l5 1.500-5 1.500H23z') + h('M7 31h8l3 11H3z'),
  ion: s(c(24, 24, 7)) + g('rotate(35 24 24)', '<ellipse cx="24" cy="24" rx="21" ry="8.500" fill="none" stroke="currentColor" stroke-width="3"/>') + g('rotate(-35 24 24)', '<ellipse cx="24" cy="24" rx="21" ry="8.500" fill="none" stroke="currentColor" stroke-width="3" opacity=".5"/>') + s(c(7, 12, 3.600) + c(41, 12, 3.600) + c(24, 40, 3)),
  missile: g('rotate(45 24 24)', s('M24 0c5.500 5 8 11 8 17v17H16V17c0-6 2.500-12 8-17zM24 13a4 4 0 1 0 0 8 4 4 0 1 0 0-8z') + h('M14.500 23L7 32v9l7.500-5zM33.500 23l7.500 9v9l-7.500-5z') + s('M18 36.500h12L24 48z')),
  plasma: s('M28 1L9 27h11l-4 20 23-28H26z') + l('M7 10l5 4M4 22h5M41 38l-5-3M44 27h-5', 3, .5),
  capital: s('M2 28l7-8h13l3-7h9l2 7h5l5 8-8 9H10zM12 25v3h4v-3zM20 25v3h4v-3zM28 25v3h4v-3z') + h('M27 6h4v6h-4zM8 13h9v6H8z') + l('M3 15.500h7', 3) + h('M14 38.500h20l-4 4H18z'),
  deflector: s(shieldRim) + h('M24 11.500v24.500C17.500 32.500 14.500 28 14.500 22v-7.500z'),
  barrier: s(shieldRim) + s('M14 17h9v7h-9zM25 17h9v7h-9zM19 26h10v7H19z') + h('M25 34.500h4L24.500 37zM16 26h1.500v5zM30.500 26h2l-2 5z'),
  aegis: s(SH + star(24, 22, 11.500)) + h('M24 14l6 8-6 9-6-9z') + l('M3 3l3 3M45 3l-3 3M2 26h2.500M46 26h-2.500', 3, .6),
  drones: h(c(9, 11, 8) + c(39, 11, 8) + c(9, 37, 8) + c(39, 37, 8)) + l('M11 13l26 22M37 13L11 35', 4) + s(c(24, 24, 10) + 'M22 17.500v4.500h-4.500v4H22v4.500h4V26h4.500v-4H26v-4.500z'),
  cloak: s('M24 4L6 13v22l18 9zM10 17l10 5v5l-10-5z') + l('M29 7l3 1.500M37 11l4 2M42 19v4M42 29v4M38 37l-4 2M29 41.500l1-.5M28 21l4-2M37 16.500l1-.5', 3.200, .75),
  racks: s('M4 26h18v17H4zM8 30v3h10v-3zM26 26h18v17H26zM30 30v3h10v-3z') + h('M15 6h18v17H15z') + s('M20 10h8v3h-8z') + l('M2 45.500h44', 2.600),
  broker: h('M5 30h8v14H5zM17 23h8v21h-8z') + s('M29 16h8v28h-8z') + l('M4 21L16 11l7 5L40 4', 4) + l('M31 3h10v9', 4),
  charter: h('M8 3h23l9 9v18H8z') + s('M31 3v9h9z') + l('M14 12h11M14 19h20M14 26h10', 2.800) + s(c(32, 33, 9)) + s('M27 40l-2 8 7-3 7 3-2-8z') + g('', `<path d="${star(32, 33, 5.500)}" fill="var(--cut,#0d1220)"/>`),
  outpost: s('M22.500 1h3v9h-3zM19 9h10l3 9H16z') + '<ellipse cx="24" cy="24" rx="21" ry="7.500" fill="none" stroke="currentColor" stroke-width="4"/>' + s('M15 21h18v7l-4 5H19z') + h('M20 34h8l-1.500 9h-5zM22.700 43h2.600v5h-2.600z') + s(c(4.500, 24, 3.300) + c(43.500, 24, 3.300)),
  network: l('M24 12L10 35M24 12l14 23M10 36h28', 3.500, .5) + s('M24 2l8 4.500v9L24 20l-8-4.500v-9zM24 8a3 3 0 1 0 0 6 3 3 0 1 0 0-6z') + s('M10 27l8 4.500v9L10 45l-8-4.500v-9zM10 33a3 3 0 1 0 0 6 3 3 0 1 0 0-6z') + s('M38 27l8 4.500v9L38 45l-8-4.500v-9zM38 33a3 3 0 1 0 0 6 3 3 0 1 0 0-6z'),
  dominion: s('M6 34L2 13l12 8L24 5l10 16 12-8-4 21zM24 19l-4 6 4 5 4-5z') + h('M6 37h36v6H6z') + s(c(2.800, 10.500, 2.600) + c(24, 3, 2.800) + c(45.200, 10.500, 2.600)),
  turrets: s('M22 4h6v20h-6z') + h('M20 9h10v4H20z') + s('M11 33a14 14 0 0 1 28 0zM19 27v3h12v-3z') + h('M7 35h36l3 9H4z') + s('M4 44h42v2.500H4z'),
  batteries: s('M12 3h6v20h-6zM30 3h6v20h-6z') + h('M10 8h10v4H10zM28 8h10v4H28z') + s('M6 33a18 14 0 0 1 36 0zM12 27.500v3h9v-3zM27 27.500v3h9v-3z') + h('M3 35h42l1 9H2z') + s('M2 44h44v2.500H2z'),
  fortress: s('M4 45V16h6v5h5V9h6v6h6V9h6v12h5v-5h6v29H29V35a5 5 0 0 0-10 0v10zM11 27v6h3v-6zM34 27v6h3v-6z') + h('M20 1h8l-2 3 2 3h-6v2h-2z') + h('M21.500 35a2.500 2.500 0 0 1 5 0v10h-5z'),
  garrison: s(SH + star(24, 23, 11)) + h(c(24, 23, 3.600)),
  precinct: s('M24 1l13 4.500v10C37 24 32 30 24 33.500 16 30 11 24 11 15.500v-10z' + star(24, 16, 8.500)) + l('M8 27l16 9 16-9', 4) + l('M8 36l16 9 16-9', 4, .5),
  scan1: s('M6 13c1 14 11 24 26 25L6 13z') + h('M19 25L31 9l5 4-13 15z') + s(c(34, 10, 4)) + s('M14 34l-6 12h18l-5-9z') + l('M38 20a12 12 0 0 1-9 9', 3, .6),
  scan2: '<circle cx="24" cy="24" r="16" fill="none" stroke="currentColor" stroke-width="3.500"/>' + s('M22 1h4v10h-4zM22 37h4v10h-4zM1 22h10v4H1zM37 22h10v4H37z') + s('M24 14l9 17-9-4-9 4z') + h('M24 27v-9l5 9.500z'),
  scan3: s('M2 24C8 13 15 8 24 8s16 5 22 16c-6 11-13 16-22 16S8 35 2 24zM24 13a11 11 0 1 0 0 22 11 11 0 1 0 0-22z') + s('M24 16l7 3.500v8.500L24 32l-7-4v-8.500zM24 19l-4 2 4 2.200 4-2.200z') + l('M10 5l3 4M24 1v3M38 5l-3 4', 3, .55),
  warp1: '<ellipse cx="24" cy="24" rx="21" ry="21" fill="none" stroke="currentColor" stroke-width="3" opacity=".45"/>' + s('M24 5l5 15 14 4-14 4-5 15-5-15-14-4 14-4z'),
  warp2: '<ellipse cx="24" cy="24" rx="21.500" ry="21.500" fill="none" stroke="currentColor" stroke-width="2.600" opacity=".45"/><ellipse cx="24" cy="24" rx="15.500" ry="15.500" fill="none" stroke="currentColor" stroke-width="2.600" opacity=".7"/>' + s('M24 10l4 10 10 4-10 4-4 10-4-10-10-4 10-4z'),
  warp3: '<ellipse cx="24" cy="24" rx="22" ry="9" fill="none" stroke="currentColor" stroke-width="2.800" opacity=".5"/><ellipse cx="24" cy="24" rx="9" ry="22" fill="none" stroke="currentColor" stroke-width="2.800" opacity=".5"/><ellipse cx="24" cy="24" rx="16" ry="16" fill="none" stroke="currentColor" stroke-width="2.600" opacity=".75"/>' + s('M24 11l3.500 9.500L37 24l-9.500 3.500L24 37l-3.500-9.500L11 24l9.500-3.500z'),
  passengers: s(c(16, 14, 7) + 'M4 40c0-11 5-16 12-16s12 5 12 16z') + h(c(34, 16, 6) + 'M31 40h14c0-10-4-15-11-15-2 0-4 .5-5.500 1.500 2 3.500 2.500 8 2.500 13.500z'),
  drive2: engine,
  drive3: g('translate(2 -8) scale(.86)', engine) + g('translate(2 14) scale(.86)', engine),
  drive4: g('translate(-1 -7) scale(.62)', engine) + g('translate(18 9) scale(.62)', engine) + g('translate(-1 25) scale(.62)', engine),
};
export const icon = k => `<svg viewBox="0 0 48 48" aria-hidden="true">${ICO[k]}</svg>`;
