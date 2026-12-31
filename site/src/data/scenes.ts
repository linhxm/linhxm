// The margins around the book: a few loose ink sketches about the open project, three on each side.
import { pen, type Sketch } from './sketches';
type Pen = ReturnType<typeof pen>;
type Pt = [number, number];
type Thing = (p: Pen, x: number, y: number) => void;

const at = (x: number, y: number, pts: Pt[]): Pt[] => pts.map(([a, b]) => [x + a, y + b]);

const rice: Thing = (p, x, y) => {
  for (const [lean, tall] of [[-44, 100], [-12, 128], [26, 118], [52, 84]]) {
    const top: Pt = [x + lean * 0.7, y + 64 - tall];
    p.stroke([[x, y + 66], [x + lean * 0.2, y + 66 - tall * 0.6], top, [x + lean * 1.2, y + 72 - tall], [x + lean * 1.5, y + 92 - tall]]);
    for (let i = 0; i < 5; i++) { const t = i / 4, a = top[0] + lean * 0.8 * t, b = top[1] + 26 * t * t; p.line(a, b, a + 4, b + 9, 'a', 0.3); }
  }
  p.line(x - 60, y + 68, x + 62, y + 67, 'n');
};
const hat: Thing = (p, x, y) => {
  p.stroke(at(x, y, [[-62, 24], [-30, -8], [0, -34], [30, -8], [62, 24]])); p.stroke(at(x, y, [[-62, 24], [0, 38], [62, 24]]));
  p.stroke(at(x, y, [[-40, 5], [0, 14], [40, 5]]), 'n'); p.stroke(at(x, y, [[-20, -14], [0, -9], [20, -14]]), 'n');
  p.stroke(at(x, y, [[-34, 31], [-22, 58], [0, 66], [22, 58], [34, 31]]), 'a');
};
const net: Thing = (p, x, y) => {
  const layers = [[-28, 0, 28], [-42, -14, 14, 42], [-18, 18]];
  layers.forEach((l, i) => l.forEach((a) => { (layers[i + 1] ?? []).forEach((b) => { if (Math.abs(a - b) < 50) p.line(x - 50 + i * 50 + 6, y + a, x + i * 50 - 6, y + b, 'n', 0.3); }); p.oval(x - 50 + i * 50, y + a, 5.5, 5.5, i === 1 ? '' : 'a'); }));
};
const books: Thing = (p, x, y) => {
  [[-54, 22, 108], [-46, 2, 96], [-50, -18, 88]].forEach(([a, b, w], i) => { p.rect(x + a, y + b, w, 18, i === 1 ? 'a' : ''); p.line(x + a + 12, y + b, x + a + 12, y + b + 18); p.line(x + a + 20, y + b + 9, x + a + w - 6, y + b + 9, 'n'); });
};
const brush: Thing = (p, x, y) => {
  p.line(x + 44, y - 58, x - 14, y + 18); p.line(x + 49, y - 54, x - 7, y + 23); p.line(x + 44, y - 58, x + 49, y - 54); p.line(x - 14, y + 18, x - 7, y + 23);
  p.stroke(at(x, y, [[-14, 18], [-26, 32], [-32, 50], [-16, 38], [-7, 23]])); p.stroke(at(x, y, [[-34, 54], [-12, 60], [12, 52], [34, 60], [54, 54]]), 'a');
};
const lens: Thing = (p, x, y) => { p.oval(x - 10, y - 12, 34, 34); p.oval(x - 10, y - 12, 29, 29, 'n'); p.line(x + 14, y + 14, x + 44, y + 48); p.line(x + 19, y + 9, x + 49, y + 43); p.line(x + 44, y + 48, x + 49, y + 43); p.stroke(at(x, y, [[-28, -18], [-22, -30], [-10, -34]]), 'n'); };
const card: Thing = (p, x, y) => {
  p.shape(at(x, y, [[-60, -30], [54, -40], [60, 32], [-54, 42]])); p.shape(at(x, y, [[-48, -16], [-18, -19], [-15, 18], [-45, 21]]), 'a'); p.oval(x - 32, y - 5, 7, 8); p.stroke(at(x, y, [[-44, 19], [-38, 7], [-24, 6], [-17, 17]]));
  p.line(x - 6, y - 16, x + 44, y - 20); p.line(x - 5, y - 2, x + 36, y - 5, 'n'); p.line(x - 4, y + 12, x + 42, y + 8, 'n');
};
const tick: Thing = (p, x, y) => { p.rect(x - 44, y - 50, 80, 100); for (let i = 0; i < 3; i++) { p.stroke(at(x, y, [[-34, -28 + i * 28], [-29, -22 + i * 28], [-18, -36 + i * 28]]), 'a'); p.line(x - 8, y - 28 + i * 28, x + 26, y - 29 + i * 28, 'n'); } };
const mask: Thing = (p, x, y) => {
  p.stroke(at(x, y, [[-42, -26], [-20, -44], [20, -44], [42, -26], [40, 10], [22, 40], [0, 48], [-22, 40], [-40, 10], [-42, -26]]));
  for (const s of [-1, 1]) { p.stroke(at(x, y, [[s * 28, -8], [s * 19, -17], [s * 9, -8]])); p.oval(x + s * 27, y + 7, 5, 5, 'a'); p.stroke(at(x, y, [[s * 42, -14], [s * 58, 6], [s * 52, 34]]), 'a'); }
  p.stroke(at(x, y, [[-20, 14], [0, 20], [20, 14], [12, 32], [0, 36], [-12, 32], [-20, 14]]));
};
const mic: Thing = (p, x, y) => { p.stroke(at(x, y, [[-14, -34], [-14, 0], [0, 12], [14, 0], [14, -34], [0, -46], [-14, -34]])); for (const b of [-28, -16, -4]) p.line(x - 13, y + b, x + 13, y + b, 'n'); p.stroke(at(x, y, [[-25, -10], [-22, 14], [0, 26], [22, 14], [25, -10]])); p.line(x, y + 24, x, y + 48); p.line(x - 18, y + 49, x + 18, y + 49); };
const voice: Thing = (p, x, y) => { for (let i = 0; i < 17; i++) { const h = 5 + 32 * Math.abs(Math.sin(i * 0.62)); p.line(x - 64 + i * 8, y - h, x - 64 + i * 8, y + h, i > 9 && i < 13 ? 'a' : '', 0.3); } };
const car: Thing = (p, x, y) => {
  p.stroke(at(x, y, [[-62, 18], [-62, 0], [-42, -4], [-26, -26], [18, -26], [36, -4], [60, 2], [62, 18]])); p.line(x - 62, y + 18, x - 44, y + 18); p.line(x - 18, y + 18, x + 20, y + 18); p.line(x + 46, y + 18, x + 62, y + 18);
  p.line(x - 40, y - 4, x + 34, y - 4, 'n'); p.line(x - 4, y - 26, x - 4, y - 4, 'n'); for (const a of [-31, 33]) { p.oval(x + a, y + 19, 12, 12); p.oval(x + a, y + 19, 4, 4, 'a'); }
};
const truck: Thing = (p, x, y) => { p.rect(x - 64, y - 42, 82, 58); for (const a of [-44, -24, -4]) p.line(x + a, y - 38, x + a, y + 12, 'n'); p.stroke(at(x, y, [[18, -22], [42, -22], [58, 0], [58, 16], [18, 16]])); p.line(x + 26, y - 14, x + 40, y - 14, 'n'); for (const a of [-44, 38]) p.oval(x + a, y + 22, 11, 11); };
const unseen: Thing = (p, x, y) => { p.oval(x - 30, y - 24, 7, 8); p.line(x - 30, y - 15, x - 30, y + 12); p.line(x - 42, y - 4, x - 18, y - 6); p.line(x - 30, y + 12, x - 40, y + 32); p.line(x - 30, y + 12, x - 20, y + 32); p.dash(x - 10, y + 4, x + 18, y + 4, 'a'); for (const r of [24, 15, 6]) p.oval(x + 44, y, r, r * 0.9, 'a'); };
const scales: Thing = (p, x, y) => { p.line(x, y - 52, x, y + 44); p.line(x - 24, y + 46, x + 24, y + 46); p.line(x - 50, y - 34, x + 50, y - 44); p.oval(x, y - 54, 4, 4, 'a'); for (const [a, b] of [[-50, -34], [50, -44]]) { p.line(x + a, y + b, x + a - 17, y + b + 42, 'n'); p.line(x + a, y + b, x + a + 17, y + b + 42, 'n'); p.stroke(at(x, y, [[a - 21, b + 42], [a, b + 58], [a + 21, b + 42], [a - 21, b + 42]])); } };
const stamp: Thing = (p, x, y) => { p.stroke(at(x, y, [[-12, 4], [-9, -18], [-16, -36], [0, -48], [16, -36], [9, -18], [12, 4]])); p.rect(x - 28, y + 4, 56, 16); p.rect(x - 24, y + 32, 48, 26, 'a'); p.line(x - 14, y + 40, x + 14, y + 40, 'a'); p.line(x - 14, y + 49, x + 8, y + 49, 'a'); };
const scroll: Thing = (p, x, y) => { p.stroke(at(x, y, [[-46, -44], [-50, -50], [-44, -56], [44, -56], [50, -50], [44, -44], [-46, -44]])); p.line(x - 40, y - 44, x - 40, y + 44); p.line(x + 40, y - 44, x + 40, y + 44); p.stroke(at(x, y, [[-46, 44], [-50, 50], [-44, 56], [44, 56], [50, 50], [44, 44], [-46, 44]])); for (let i = 0; i < 5; i++) p.line(x - 28, y - 28 + i * 14, x + 28 - (i % 2) * 14, y - 28 + i * 14, i === 2 ? 'a' : 'n'); };
const abacus: Thing = (p, x, y) => { p.rect(x - 58, y - 40, 116, 80); p.line(x - 58, y - 14, x + 58, y - 14); for (let i = 0; i < 5; i++) { const a = x - 42 + i * 21; p.line(a, y - 40, a, y + 40, 'n'); p.oval(a, y - 26 - (i % 2) * 6, 7, 5, i % 2 ? 'a' : ''); for (let k = 0; k < 2; k++) p.oval(a, y + (i % 3 ? 14 : -4) + k * 12, 7, 5); } };
const coins: Thing = (p, x, y) => { for (const [a, b, c] of [[-26, -18, ''], [22, -4, 'a'], [-12, 32, '']] as const) { p.oval(x + a, y + b, 24, 24, c); p.rect(x + a - 7, y + b - 7, 14, 14, c); } };
const basket: Thing = (p, x, y) => { p.stroke(at(x, y, [[-50, -4], [-36, 36], [36, 36], [50, -4]])); p.stroke(at(x, y, [[-52, -4], [0, 4], [52, -4]])); for (const a of [-28, 0, 28]) p.line(x + a, y + 2, x + a * 0.8, y + 36, 'n'); for (const [a, b] of [[-26, -16], [0, -14], [26, -16], [-13, -34], [14, -34]]) p.oval(x + a, y + b, 12, 12, 'a'); };
const ask: Thing = (p, x, y) => { p.stroke(at(x, y, [[-50, 6], [-54, -20], [-34, -42], [34, -42], [54, -20], [50, 8], [30, 22], [-10, 22], [-28, 42], [-26, 20], [-50, 6]])); for (const a of [-20, 0, 20]) p.oval(x + a, y - 10, 3.5, 3.5, 'a'); };
const web: Thing = (p, x, y) => { const n: Pt[] = [[-54, -30], [-20, -46], [-34, 6], [4, -8], [44, -38], [50, 14], [10, 38], [-38, 42]]; for (const [a, b] of [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [3, 5], [4, 5], [3, 6], [2, 7], [6, 7], [5, 6]]) { const [[x1, y1], [x2, y2]] = [n[a], n[b]], l = Math.hypot(x2 - x1, y2 - y1), u = ((x2 - x1) / l) * 8, v = ((y2 - y1) / l) * 8; p.line(x + x1 + u, y + y1 + v, x + x2 - u, y + y2 - v, a === 3 || b === 3 ? 'a' : 'n', 0.4); } n.forEach(([a, b], i) => p.oval(x + a, y + b, 6, 6, i === 3 ? 'a' : '')); p.oval(x + 4, y - 8, 14, 14, 'a'); };
const shield: Thing = (p, x, y) => { p.stroke(at(x, y, [[0, -50], [-22, -38], [-42, -36], [-40, 6], [-24, 36], [0, 52], [24, 36], [40, 6], [42, -36], [22, -38], [0, -50]])); p.stroke(at(x, y, [[-18, 0], [-4, 16], [20, -18]]), 'a'); };
const film: Thing = (p, x, y) => { p.line(x - 64, y - 30, x + 64, y - 34); p.line(x - 64, y + 34, x + 64, y + 30); for (let i = 0; i < 7; i++) { p.rect(x - 58 + i * 18, y - 28 - i * 0.5, 7, 5, 'n'); p.rect(x - 58 + i * 18, y + 25 - i * 0.5, 7, 5, 'n'); } for (let i = 0; i < 3; i++) p.rect(x - 58 + i * 40, y - 16 - i, 34, 34, i === 1 ? 'a' : ''); };
const reel: Thing = (p, x, y) => { p.oval(x, y, 46, 46); p.oval(x, y, 7, 7, 'a'); for (let i = 0; i < 5; i++) p.oval(x + Math.cos(i * 1.257) * 27, y + Math.sin(i * 1.257) * 27, 10, 10); p.stroke(at(x, y, [[0, 46], [34, 50], [66, 42]])); };
const eye: Thing = (p, x, y) => { p.stroke(at(x, y, [[-52, 0], [-26, -26], [26, -26], [52, 0], [26, 24], [-26, 24], [-52, 0]])); p.oval(x, y, 16, 16, 'a'); p.oval(x, y, 6, 6, 'a'); for (let i = 0; i < 5; i++) p.line(x - 32 + i * 16, y - 26 - Math.sin((i / 4) * 3.14) * 6, x - 38 + i * 19, y - 38 - Math.sin((i / 4) * 3.14) * 9, 'n'); };
const hand: Thing = (p, x, y) => {
  p.stroke(at(x, y, [[-20, 56], [-24, 24], [-46, 2], [-52, -12], [-42, -14], [-24, 2], [-28, -44], [-20, -50], [-13, -42], [-10, -6], [-8, -56], [1, -62], [8, -54], [8, -6], [13, -48], [21, -52], [27, -44], [24, 0], [32, -28], [40, -30], [44, -22], [36, 20], [26, 34], [24, 56]]));
  for (const [a, b] of [[-46, -8], [-20, -42], [0, -54], [20, -44], [38, -24], [0, 40]]) p.oval(x + a, y + b, 3, 3, 'a');
};
const rain: Thing = (p, x, y) => { p.stroke(at(x, y, [[-44, 8], [-54, -8], [-38, -22], [-22, -20], [-10, -38], [16, -34], [22, -20], [42, -18], [50, 0], [40, 10], [-44, 8]])); for (let i = 0; i < 5; i++) p.line(x - 32 + i * 17, y + 20, x - 38 + i * 17, y + 38, 'a'); };
const stars: Thing = (p, x, y) => { const n: Pt[] = [[-58, -22], [-34, -40], [-12, -18], [14, -28], [22, 8], [54, 20], [40, 44], [8, 34]]; n.forEach(([a, b], i) => { if (i < 7) p.line(x + a, y + b, x + n[i + 1][0], y + n[i + 1][1], 'n', 0.3); for (let k = 0; k < 2; k++) { const t = k * 1.57 + 0.2; p.line(x + a - Math.cos(t) * 7, y + b - Math.sin(t) * 7, x + a + Math.cos(t) * 7, y + b + Math.sin(t) * 7, i % 3 ? '' : 'a', 0.2); } }); p.line(x + 8, y + 34, x + 22, y + 8, 'n', 0.3); };
const moon: Thing = (p, x, y) => { p.stroke(at(x, y, [[14, -48], [-26, -40], [-44, 0], [-24, 40], [18, 46], [40, 26], [4, 22], [-12, -4], [-6, -32], [14, -48]])); p.oval(x + 30, y - 18, 3, 3, 'a'); p.oval(x + 48, y + 2, 2, 2, 'a'); };
const wheel: Thing = (p, x, y) => { p.oval(x, y, 52, 52); p.oval(x, y, 40, 40, 'n'); for (let i = 0; i < 12; i++) p.line(x + Math.cos(i * 0.5236) * 40, y + Math.sin(i * 0.5236) * 40, x + Math.cos(i * 0.5236) * 52, y + Math.sin(i * 0.5236) * 52, 'n', 0.3); p.oval(x, y, 22, 22, 'a'); p.stroke(at(x, y, [[0, -22], [11, -16], [11, -5], [0, 0], [-11, 5], [-11, 16], [0, 22]]), 'a'); };
const tarot: Thing = (p, x, y) => { p.shape(at(x, y, [[-34, -52], [28, -56], [36, 50], [-26, 54]])); p.shape(at(x, y, [[-27, -45], [22, -48], [29, 43], [-20, 46]]), 'n'); p.oval(x + 1, y - 10, 13, 13, 'a'); for (let i = 0; i < 8; i++) p.line(x + 1 + Math.cos(i * 0.785) * 17, y - 10 + Math.sin(i * 0.785) * 17, x + 1 + Math.cos(i * 0.785) * 23, y - 10 + Math.sin(i * 0.785) * 23, 'a', 0.2); p.stroke(at(x, y, [[-18, 34], [-6, 20], [6, 30], [16, 18], [26, 32]])); };
const kite: Thing = (p, x, y) => { p.shape(at(x, y, [[10, -58], [44, -22], [4, 26], [-26, -20]])); p.line(x + 10, y - 58, x + 4, y + 26, 'n'); p.line(x - 26, y - 20, x + 44, y - 22, 'n'); p.stroke(at(x, y, [[4, 26], [-10, 40], [8, 50], [-8, 62], [-30, 70]]), 'a'); };
const heart: Thing = (p, x, y) => { for (let i = 0; i < 26; i++) { const t = (i / 26) * 6.283; p.oval(x + 48 * Math.sin(t) ** 3, y - 4 - (39 * Math.cos(t) - 15 * Math.cos(2 * t) - 6 * Math.cos(3 * t) - 3 * Math.cos(4 * t)), 2.4, 2.4, i % 3 ? 'a' : ''); } };
const gate: Thing = (p, x, y) => { for (const a of [-38, 38]) p.line(x + a, y - 30, x + a, y + 48); p.stroke(at(x, y, [[-56, -34], [-30, -40], [0, -40], [30, -40], [56, -34]])); p.line(x - 46, y - 24, x + 46, y - 24); p.rect(x - 15, y - 16, 30, 28, 'a'); p.word(x - 4, y + 4, '?', 'a'); p.stroke(at(x, y, [[-60, 52], [-20, 46], [20, 54], [60, 48]]), 'n'); };
const report: Thing = (p, x, y) => { p.rect(x - 36, y - 48, 72, 96); for (const b of [-32, -20, -8]) p.line(x - 24, y + b, x + 22, y + b, 'n'); p.stroke(at(x, y, [[-24, 34], [-10, 16], [4, 26], [22, 4]]), 'a'); };

// One drawing on its own, for the pages outside the book.
export const doodle = (name: keyof typeof doodles, seed = 77): Sketch => { const p = pen(seed); doodles[name](p, 75, 72); return p.done(150, 144); };
const clip: Thing = (p, x, y) => {
  p.rect(x - 56, y - 52, 112, 68); p.stroke(at(x, y, [[-12, -36], [-12, 0]])); p.stroke(at(x, y, [[-12, 0], [18, -18]])); p.stroke(at(x, y, [[18, -18], [-12, -36]]));
  for (let i = 0; i < 13; i++) { const h = 3 + 13 * Math.abs(Math.sin(i * 0.8)); p.line(x - 54 + i * 9, y + 38 - h, x - 54 + i * 9, y + 38 + h, i > 6 && i < 11 ? 'a' : '', 0.2); }
};
const hidden: Thing = (p, x, y) => {
  p.stroke(at(x, y, [[-70, 32], [-70, 14], [-56, 10], [-46, -8], [-14, -8], [-2, 10], [12, 15], [12, 32]])); p.line(x - 70, y + 32, x + 12, y + 32); p.line(x - 54, y + 10, x - 4, y + 10, 'n');
  for (const a of [-50, -8]) p.oval(x + a, y + 33, 9, 9);
  p.dash(x + 14, y + 4, x + 34, y - 8, 'a'); p.oval(x + 52, y - 28, 8, 9, 'a'); for (const [a, b, c, d] of [[52, -18, 52, 10], [38, -6, 66, -8], [52, 10, 42, 32], [52, 10, 62, 32]]) p.dash(x + a, y + b, x + c, y + d, 'a');
};
const cloud: Thing = (p, x, y) => {
  p.stroke(at(x, y, [[-40, 4], [-60, 2], [-62, -18], [-44, -26], [-34, -50], [-4, -56], [14, -38], [40, -42], [52, -22], [62, -8], [50, 4], [-40, 4]]));
  for (const [i, a] of [-44, 0, 44].entries()) { p.line(x + a * 0.8, y + 6, x + a, y + 28, i === 1 ? 'a' : 'n', 0.3); p.rect(x + a - 15, y + 29, 30, 26, i === 1 ? 'a' : ''); p.line(x + a - 7, y + 38, x + a + 7, y + 38, 'n', 0.3); p.line(x + a - 7, y + 46, x + a + 3, y + 46, 'n', 0.3); }
};
const doodles = { rice, net, cloud, gate, heart, report, card, tarot, hand, film, shield, abacus, scales, clip, hidden };

const plan: Record<string, [Thing[], Thing[]]> = {
  home: [[rice, hat], [net, rice]],
  study: [[books, brush], [scroll, net]],
  'student-card': [[card, lens], [tick, card]],
  'deepfake-detection': [[mask, voice], [mic, mask]],
  beliefmem: [[car, unseen], [truck, eye]],
  clausebid: [[scales, scroll], [stamp, tick]],
  socai: [[abacus, basket], [ask, coins]],
  aabw: [[coins, shield], [web, lens]],
  'muvi-search': [[reel, eye], [film, mic]],
  'sign-language': [[hand, ask], [rain, hand]],
  sorcererxstreme: [[wheel, stars], [moon, tarot]],
  side: [[kite, gate], [heart, report]],
};
const panel = (things: Thing[], seed: number, shift: number): Sketch => {
  const p = pen(seed);
  things.forEach((draw, i) => draw(p, 80 + ((i + shift) % 2) * 20, 130 + shift * 50 + i * 230));
  return p.done(180, 560);
};
export const scenes = Object.fromEntries(Object.entries(plan).map(([id, [left, right]], i) => [id, { left: panel(left, 311 + i * 17, 0), right: panel(right, 911 + i * 23, 1) }]));
