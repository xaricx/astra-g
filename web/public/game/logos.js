// Emblems for the five factions, pirates and police. Plain shapes on a 48 by 48 sheet, used in menus and painted into the star map.
const c = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`, ring = (x, y, r, w) => c(x, y, r) + c(x, y, r - w);
const ray = (a, r0, r1, w) => { const C = Math.cos(a), S = Math.sin(a), p = (r, s) => `${(24 + C * r - S * s).toFixed(1)} ${(27 + S * r + C * s).toFixed(1)}`; return `M${p(r0, -w)}L${p(r1, 0)}L${p(r0, w)}z`; };
const star = (x, y, r, q = r * .42) => 'M' + Array.from({ length: 10 }, (_, i) => { const a = i / 10 * 6.2832 - 1.5708, z = i % 2 ? q : r; return `${(x + Math.cos(a) * z).toFixed(1)} ${(y + Math.sin(a) * z).toFixed(1)}`; }).join('L') + 'z';
const gear = (() => { let d = ''; for (let i = 0; i < 8; i++) { const a = i / 8 * 6.2832, p = (r, o) => `${(24 + Math.cos(a + o) * r).toFixed(1)} ${(24 + Math.sin(a + o) * r).toFixed(1)}`; d += `M${p(17.600, -.21)}L${p(22.500, -.17)}L${p(22.500, .17)}L${p(17.600, .21)}z`; } return d; })();
export const LOGOS = [
  [[-2.7, -2.13, -1.57, -1.01, -.44].map(a => ray(a, 14, 24, 2.400)).join('') + 'M13 27a11 11 0 0 1 22 0z', 'M1 31l19 3 4 5 4-5 19-3-15 9-8 7-8-7z'],                                                    // Aurelian: a sun over swept wings
  ['M24 13C17 4 8 3 1 6c8 2 12 7 14 13 2 5 5 8 9 9 4-1 7-4 9-9 2-6 6-11 14-13-7-3-16-2-23 7z', 'M24 31c-3 0-5-1-7-3 1 6 3 11 7 17 4-6 6-11 7-17-2 2-4 3-7 3z' + c(24, 21, 0.1)],                       // Halcyon: a diving kingfisher
  ['M2 5h9l13 26L37 5h9L27 45h-6z', 'M15 5h18l-9 18z'],                                                                                                                                             // Vantor: an armoured V
  [gear + ring(24, 24, 17.500, 4.500), 'M21 13h7v11.500a6.500 6.500 0 1 1-10.800 4.900l4.800-2a1.900 1.900 0 1 0 3-1.300L21 24z'],   // Korrin: a salvage hook in a gear
  [c(24, 24, 8) + ring(24, 24, 19, 3), c(24, 5, 5) + c(7.500, 33.500, 5) + c(40.500, 33.500, 5)],   // Orbital: three stations on one orbit
  ['M24 3C13 3 6 10 6 20c0 6 3 10 7 12v7h22v-7c4-2 7-6 7-12C42 10 35 3 24 3zM16 17a5 5 0 1 0 0 10 5 5 0 1 0 0-10zM32 17a5 5 0 1 0 0 10 5 5 0 1 0 0-10zM24 26l3.500 6h-7z', 'M14 41h4v4h-4zM22 41h4v4h-4zM30 41h4v4h-4z'],   // pirates
  ['M24 2l17 6v14c0 11-7 19-17 24C14 41 7 33 7 22V8z' + star(24, 23, 11.500), c(24, 23, 3.200)],                                                                                                     // police
];
export const MARK = { pirate: 5, police: 6 };
// solid shapes in the faction's colour; the second path sits a little lighter
export const logo = (i, col = 'currentColor', cls = '') => `<svg class="lg ${cls}" viewBox="0 0 48 48" aria-hidden="true" style="color:${col}"><path fill="currentColor" fill-rule="evenodd" d="${LOGOS[i][0]}"/><path fill="currentColor" fill-rule="evenodd" opacity=".72" d="${LOGOS[i][1]}"/></svg>`;
