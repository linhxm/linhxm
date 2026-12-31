// Ink drawings for the book, drawn at build time by a pen with a slightly unsteady hand.
type Pt = [number, number];
export type Sketch = { box: string; strokes: { d: string; c: string }[]; words: { x: number; y: number; t: string; c: string }[] };

export const pen = (seed: number) => {
  const strokes: Sketch['strokes'] = [], words: Sketch['words'] = [];
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const off = (a: number) => (random() - 0.5) * 2 * a;
  const n = (v: number) => +v.toFixed(1);
  // One stroke through the points, rounded at each of them.
  const stroke = (pts: Pt[], c = '') => {
    let d = `M${n(pts[0][0])} ${n(pts[0][1])}`;
    for (let i = 1; i < pts.length - 1; i++) d += `Q${n(pts[i][0])} ${n(pts[i][1])} ${n((pts[i][0] + pts[i + 1][0]) / 2)} ${n((pts[i][1] + pts[i + 1][1]) / 2)}`;
    const end = pts[pts.length - 1];
    strokes.push({ d: `${d}L${n(end[0])} ${n(end[1])}`, c });
  };
  const line = (x1: number, y1: number, x2: number, y2: number, c = '', wobble = 0.8) => {
    const length = Math.hypot(x2 - x1, y2 - y1), parts = Math.max(2, Math.round(length / 16));
    stroke(Array.from({ length: parts + 1 }, (_, i) => [x1 + ((x2 - x1) * i) / parts + off(wobble), y1 + ((y2 - y1) * i) / parts + off(wobble)] as Pt), c);
  };
  const shape = (pts: Pt[], c = '') => pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; line(p[0], p[1], q[0], q[1], c); });
  const rect = (x: number, y: number, w: number, h: number, c = '') => shape([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], c);
  const oval = (x: number, y: number, rx: number, ry = rx, c = '', turn = 0) => {
    const from = random() * 6, steps = Math.max(9, Math.round(rx));
    stroke(Array.from({ length: steps + 2 }, (_, i) => {
      const a = from + (i / steps) * Math.PI * 2, k = 1 + off(Math.min(0.035, 0.6 / rx)), px = Math.cos(a) * rx * k, py = Math.sin(a) * ry * k;
      return [x + px * Math.cos(turn) - py * Math.sin(turn), y + px * Math.sin(turn) + py * Math.cos(turn)] as Pt;
    }), c);
  };
  const arrow = (x1: number, y1: number, x2: number, y2: number, c = '') => {
    const a = Math.atan2(y2 - y1, x2 - x1);
    line(x1, y1, x2, y2, c);
    stroke([[x2 - 8 * Math.cos(a - 0.5), y2 - 8 * Math.sin(a - 0.5)], [x2, y2], [x2 - 8 * Math.cos(a + 0.5), y2 - 8 * Math.sin(a + 0.5)]], c);
  };
  const word = (x: number, y: number, t: string, c = '') => words.push({ x, y, t, c });
  const dash = (x1: number, y1: number, x2: number, y2: number, c = '') => { const l = Math.hypot(x2 - x1, y2 - y1), n = Math.max(2, Math.round(l / 8)); for (let i = 0; i < n; i++) { const t = i / n, u = t + 0.55 / n; line(x1 + (x2 - x1) * t, y1 + (y2 - y1) * t, x1 + (x2 - x1) * u, y1 + (y2 - y1) * u, c, 0.2); } };
  // Slanted pen strokes that fill a box with shade
  const hatch = (x: number, y: number, w: number, h: number, gap: number) => { for (let i = gap; i < w + h; i += gap) line(x + Math.max(0, i - h), y + Math.min(i, h), x + Math.min(i, w), y + Math.max(0, i - w), 'n', 0.4); };
  const done = (w: number, h: number): Sketch => ({ box: `0 0 ${w} ${h}`, strokes, words });
  return { random, off, stroke, line, shape, rect, oval, arrow, dash, hatch, word, done };
};

// The cover: a rice plant whose roots spread into a neural network.
const cover = () => {
  const p = pen(1704);
  const base: Pt = [150, 214];
  const grain = (x: number, y: number, a: number) => {
    const at = (along: number, side: number): Pt => [x + along * Math.cos(a) - side * Math.sin(a), y + along * Math.sin(a) + side * Math.cos(a)];
    p.stroke([at(0, 0), at(3, 2.6), at(8, 2.2), at(11, 0), at(8, -2.2), at(3, -2.6), at(0, 0)], 'g');
  };
  // Stems rise, lean out and bow under the weight of the grain.
  for (const [lean, height, droop] of [[-66, 150, 1], [-26, 186, 0.8], [22, 192, 0.9], [62, 158, 1], [96, 112, 0.9]] as const) {
    const at = (t: number): Pt => {
      const bend = Math.max(0, t - 0.62) / 0.38;
      return [base[0] + lean * t * t + Math.sign(lean) * bend * bend * 34 * droop, base[1] - height * Math.sin(Math.min(1, t * 1.06) * 1.62) + bend * bend * 46 * droop];
    };
    p.stroke(Array.from({ length: 23 }, (_, i) => at(i / 22)));
    for (let i = 0; i < 13; i++) {
      const t = 0.6 + i * 0.031, [x, y] = at(t), [x2, y2] = at(t + 0.02);
      const a = Math.atan2(y2 - y, x2 - x), side = i % 2 ? 1 : -1;
      grain(x, y, a + side * (0.55 + p.off(0.12)));
    }
  }
  // Long blades
  for (const [x, y, lift] of [[-104, -52, 74], [-84, -112, 60], [112, -44, 70], [82, -104, 58], [-40, -92, 26], [46, -84, 26]] as const) {
    const edge = (width: number) => Array.from({ length: 13 }, (_, i): Pt => {
      const t = i / 12;
      return [base[0] + x * t + width * Math.sin(Math.PI * t), base[1] + y * t - lift * Math.sin(Math.PI * t * 0.86)];
    });
    p.stroke(edge(-2.5)); p.stroke(edge(3));
  }
  // The ground, then the roots
  p.line(14, 216, 122, 214); p.line(178, 214, 288, 216);
  for (let i = 0; i < 9; i++) { const x = 24 + i * 31 + p.off(6); if (Math.abs(x - 150) > 32) p.line(x, 221, x + 9, 220 + p.off(1)); }
  const layers = [[[150, 219]], [92, 150, 208].map((x) => [x, 256]), [48, 99, 150, 201, 252].map((x) => [x, 302]), [74, 125, 175, 226].map((x) => [x, 346]), [118, 182].map((x) => [x, 384])] as Pt[][];
  layers.forEach((layer, l) => layer.forEach(([x, y], i) => {
    (layers[l + 1] ?? []).forEach(([x2, y2]) => {
      const length = Math.hypot(x2 - x, y2 - y);
      if (length > 122) return;
      const gap = l ? 6 / length : 0, sag = p.off(5);
      p.stroke(Array.from({ length: 7 }, (_, k): Pt => { const t = gap + (1 - gap - 6 / length) * (k / 6); return [x + (x2 - x) * t + sag * Math.sin(Math.PI * t), y + (y2 - y) * t + p.off(0.6)]; }), (i + l) % 3 ? 'n' : 'n a');
    });
    if (l) p.oval(x, y, 5, 5, (i + l) % 3 ? '' : 'a');
  }));
  return p.done(300, 396);
};

const studentCard = () => {
  const p = pen(94);
  // The photo: a card lying on a desk, a little askew
  p.rect(10, 14, 196, 146); p.hatch(12, 134, 192, 24, 9);
  p.shape([[34, 50], [172, 30], [186, 122], [48, 142]]); p.shape([[37, 53], [170, 34], [183, 119], [51, 138]], 'n');
  p.line(38, 66, 175, 47, 'n'); p.oval(50, 57, 5, 5); p.line(60, 58, 122, 49); p.line(128, 48, 150, 45, 'n');
  p.shape([[52, 76], [88, 71], [94, 118], [58, 123]], 'a');
  p.oval(72, 88, 8, 9); p.stroke([[64, 86], [66, 78], [74, 77], [80, 84]]); p.stroke([[60, 117], [63, 105], [74, 101], [86, 104], [90, 113]]); p.line(71, 100, 73, 106, 'n');
  p.shape([[100, 74], [164, 65], [166, 79], [102, 88]], 'a'); p.stroke([[106, 81], [114, 77], [122, 81], [132, 74], [142, 78], [158, 72]]);
  p.shape([[103, 96], [152, 89], [154, 103], [105, 110]], 'a'); for (let i = 0; i < 7; i++) p.line(110 + i * 6, 100 - i * 0.8, 111 + i * 6, 104 - i * 0.8);
  for (let i = 0; i < 15; i++) p.line(106 + i * 4.4, 118 - i * 0.62, 107 + i * 4.4, 125 - i * 0.62, i % 3 ? 'n' : '');
  // The box YOLOv10 draws round the card
  for (const [x, y, a, b] of [[24, 24, 1, 1], [194, 24, -1, 1], [24, 150, 1, -1], [194, 150, -1, -1]]) { p.line(x, y, x + a * 18, y, 'a'); p.line(x, y, x, y + b * 16, 'a'); }
  p.arrow(214, 86, 248, 86);
  // The ledger it fills in
  p.shape([[260, 18], [386, 14], [390, 166], [262, 168]]); p.line(270, 19, 272, 166, 'n'); p.line(262, 40, 388, 37);
  p.word(280, 33, 'the record');
  p.rect(284, 50, 30, 36, 'a'); p.oval(299, 63, 6, 7); p.stroke([[288, 84], [292, 74], [306, 74], [311, 84]]);
  p.word(324, 72, 'portrait'); p.word(284, 106, 'name'); p.stroke([[322, 104], [336, 99], [350, 104], [376, 98]], 'a'); p.line(284, 111, 380, 109, 'n');
  p.word(284, 134, 'student ID'); p.line(284, 139, 380, 137, 'n'); for (let i = 0; i < 7; i++) p.line(286 + i * 12, 147, 287 + i * 12, 155, 'a');
  for (const [x, t] of [[22, '1. find the card'], [150, '2. clean each part'], [288, '3. read it']] as const) p.word(x, 198, t);
  p.line(22, 205, 118, 205, 'n'); p.line(150, 205, 262, 205, 'n'); p.line(288, 205, 350, 205, 'n');
  return p.done(400, 212);
};

const deepfake = () => {
  const p = pen(973);
  // A video call with a friendly face; the checker watches the mouth
  p.rect(10, 12, 164, 132); p.rect(17, 19, 150, 104, 'n'); p.shape([[22, 129], [22, 139], [31, 134]], 'a'); p.line(40, 134, 164, 134, 'n'); p.line(40, 134, 96, 134, 'a'); p.oval(96, 134, 3.4, 3.4, 'a');
  p.stroke([[42, 122], [48, 106], [70, 98], [92, 102], [114, 98], [136, 106], [142, 122]]); p.stroke([[80, 101], [92, 111], [104, 101]], 'n');
  p.oval(92, 66, 31, 32); p.stroke([[62, 60], [66, 38], [92, 27], [118, 38], [122, 60]]); p.stroke([[64, 52], [80, 52], [94, 42], [106, 52], [120, 53]]);
  for (const x of [80, 104]) { p.oval(x, 65, 1.8, 2.4); p.oval(x, 65, 0.8, 1.2); } p.stroke([[84, 79], [92, 85], [100, 79]]);
  for (const [x, y, a, b] of [[74, 72, 1, 1], [110, 72, -1, 1], [74, 92, 1, -1], [110, 92, -1, -1]]) { p.line(x, y, x + a * 8, y, 'a', 0.3); p.line(x, y, x, y + b * 6, 'a', 0.3); }
  p.stroke([[112, 84], [146, 104], [184, 130]], 'n');
  // The voice, and the moment where the two part
  p.line(190, 60, 394, 60, 'n');
  for (let i = 0; i < 40; i++) { const h = 4 + 30 * Math.abs(Math.sin(i * 0.42) * Math.cos(i * 0.17 + 0.4)) + p.random() * 5; p.line(192 + i * 5.1, 60 - h, 192 + i * 5.1, 60 + h, i > 25 && i < 33 ? 'a' : i % 4 ? 'n' : '', 0.3); }
  // The same face, moment by moment: mouth open when the voice is loud, except once
  for (let i = 0; i < 6; i++) {
    const x = 205 + i * 34.5, y = 134, open = [4, 5, 2, 4, 0, 5][i], c = i === 4 ? 'a' : '';
    p.oval(x, y, 13, 13, c); p.line(x - 5, y - 4, x - 5, y - 2, c, 0.1); p.line(x + 5, y - 4, x + 5, y - 2, c, 0.1);
    if (open) p.oval(x, y + 5, 3.6, open * 0.8, c); else p.line(x - 5, y + 5, x + 5, y + 5, c, 0.2);
    p.dash(x, 116, x, 100, i === 4 ? 'a' : 'n');
  }
  p.oval(343, 90, 25, 74, 'a');
  p.word(20, 168, 'the video'); p.word(192, 16, 'the voice'); p.word(252, 186, 'out of step here', 'a');
  p.word(20, 192, 'do they move together?');
  return p.done(400, 204);
};

const beliefmem = () => {
  const p = pen(133);
  // The street from above
  p.line(4, 20, 396, 14); p.line(4, 26, 396, 20, 'n'); p.line(4, 178, 396, 182); p.line(4, 172, 396, 176, 'n');
  for (let i = 0; i < 9; i++) if (i < 3 || i > 5) p.line(14 + i * 44, 104, 36 + i * 44, 104, 'n');
  const tree = (x: number, y: number) => { for (const r of [13, 8, 3]) p.oval(x, y, r, r, 'n'); for (let i = 0; i < 6; i++) p.line(x + Math.cos(i) * 5, y + Math.sin(i) * 5, x + Math.cos(i) * 13, y + Math.sin(i) * 13, 'n'); };
  tree(40, 6); tree(118, 198); tree(238, 200);
  // The car and what it can see
  p.stroke([[22, 124], [30, 120], [72, 120], [84, 125], [86, 139], [84, 152], [72, 157], [30, 157], [22, 153], [20, 139], [22, 124]]);
  p.stroke([[62, 125], [70, 131], [70, 146], [62, 152]]); p.stroke([[38, 125], [34, 131], [34, 146], [38, 152]]); p.line(38, 125, 62, 125); p.line(38, 152, 62, 152);
  for (const x of [32, 68]) { p.line(x, 118, x + 9, 118); p.line(x, 159, x + 9, 159); } p.oval(51, 138, 4, 4, 'a');
  p.line(88, 130, 158, 44, 'n'); p.line(158, 44, 178, 20, 'n'); p.line(88, 141, 270, 118, 'n'); p.line(270, 118, 392, 101, 'n');
  for (let i = 0; i < 9; i++) p.line(98 + i * 3, 122 - i * 4, 98 + i * 3 + 6, 139 - i * 0.6, 'n');
  // The truck in the way
  p.rect(158, 46, 84, 70); p.rect(163, 51, 74, 60, 'n'); for (let i = 1; i < 6; i++) p.line(158 + i * 14, 52, 158 + i * 14, 110, 'n');
  p.rect(246, 53, 27, 56); p.stroke([[262, 58], [268, 80], [262, 104]]); p.line(242, 74, 246, 74); p.line(242, 88, 246, 88);
  // Someone walks behind it
  const walker = (x: number, y: number, c: string) => { p.oval(x, y - 15, 4, 4.5, c); p.line(x, y - 10, x, y + 2, c); p.line(x - 6, y - 5, x + 6, y - 6, c); p.line(x, y + 2, x - 5, y + 11, c); p.line(x, y + 2, x + 5, y + 11, c); };
  walker(330, 152, ''); p.dash(329, 130, 326, 112, 'a');
  p.oval(326, 98, 11, 9, 'a'); p.oval(320, 72, 18, 14, 'a'); p.oval(320, 72, 10, 8, 'a'); p.oval(311, 40, 29, 18, 'a'); p.oval(311, 40, 19, 12, 'a'); p.oval(311, 40, 9, 6, 'a');
  p.dash(326, 90, 321, 80, 'a'); p.dash(318, 62, 313, 50, 'a');
  p.word(30, 96, 'the car'); p.word(182, 86, 'truck'); p.word(342, 156, 'last seen'); p.word(344, 100, 'after 1 s', 'a'); p.word(344, 76, '2 s', 'a'); p.word(346, 44, '3 s', 'a');
  return p.done(408, 212);
};

const clausebid = () => {
  const p = pen(64);
  // The bid bond under the glass
  p.shape([[14, 10], [142, 8], [144, 172], [16, 174]]); p.line(20, 15, 137, 14, 'n'); p.word(48, 32, 'Bid bond'); p.line(44, 38, 112, 37);
  [52, 64, 76, 124, 136].forEach((y, i) => p.line(28, y, 130 - (i % 3) * 13, y, 'n'));
  p.line(28, 98, 58, 98); p.line(98, 98, 130, 98); p.rect(63, 88, 31, 18, 'a'); p.line(28, 110, 60, 110, 'n'); p.line(98, 110, 122, 110, 'n');
  p.oval(79, 97, 34, 34); p.oval(79, 97, 38, 38); p.stroke([[56, 80], [64, 71], [76, 67]], 'n');
  p.line(106, 124, 146, 160); p.line(101, 129, 141, 166); p.line(146, 160, 141, 166); p.line(112, 128, 107, 134);
  p.oval(118, 153, 11, 11, 'a'); p.oval(118, 153, 8, 8, 'a'); p.line(112, 153, 124, 153, 'a');
  p.arrow(152, 84, 198, 70, 'a'); p.word(150, 106, 'two words', 'a'); p.word(150, 121, 'missing', 'a');
  // The page the rule comes from, and the law books
  p.shape([[206, 12], [292, 10], [294, 118], [208, 120]]); p.line(294, 20, 300, 21, 'n'); p.line(300, 21, 302, 126, 'n'); p.line(302, 126, 216, 128, 'n');
  [26, 38, 74, 86, 98, 110].forEach((y, i) => p.line(218, y, 282 - (i % 2) * 14, y, 'n')); p.line(218, 52, 284, 51, 'a'); p.line(218, 61, 268, 60, 'a'); p.stroke([[212, 46], [208, 56], [212, 66]], 'a');
  for (const [y, w] of [[132, 100], [146, 92], [160, 104]]) { p.rect(204, y, w, 12); p.line(216, y, 216, y + 12); p.line(204 + w - 10, y + 2, 204 + w - 10, y + 10, 'n'); p.line(224, y + 6, 260, y + 6, 'n'); }
  // The four rounds of checking
  ['find', 'understand', 'prepare', 'check'].forEach((t, i) => { const y = 20 + i * 38; p.rect(326, y, 15, 15); p.stroke([[329, y + 7], [333, y + 12], [345, y - 4]], 'a'); p.word(350, y + 13, t); if (i < 3) p.dash(333, y + 19, 333, y + 34, 'n'); });
  p.word(206, 196, 'the law and the source page'); p.word(16, 196, 'every line is read');
  return p.done(424, 206);
};

const socai = () => {
  const p = pen(715);
  for (let i = 0; i <= 4; i++) p.line(10 + i * 31, 16, 11 + i * 31, 142); for (let i = 0; i <= 7; i++) p.line(10, 16 + i * 18, 134, 16 + i * 18, i > 1 ? 'n' : '');
  for (let r = 0; r < 7; r++) for (let c = 0; c < 4; c++) if (p.random() > 0.24) p.stroke([[15 + c * 31, 27 + r * 18], [21 + c * 31, 22 + r * 18 + p.off(2)], [27 + c * 31, 28 + r * 18], [35 + c * 31, 24 + r * 18 + p.off(2)]], r === 3 ? 'a' : r ? 'n' : '');
  p.oval(118, 110, 15, 9, 'n'); p.oval(119, 111, 13, 8, 'n'); p.line(12, 124, 40, 134, 'a');
  p.arrow(142, 80, 166, 80);
  // The abacus: code does the sums
  p.rect(174, 30, 98, 100); p.rect(179, 35, 88, 90); p.line(179, 62, 267, 62); p.line(179, 65, 267, 65);
  for (let c = 0; c < 6; c++) { const x = 189 + c * 13.6, up = c % 3 === 1; p.line(x, 35, x, 125, 'n'); p.oval(x, up ? 56 : 42, 5.4, 4.2, up ? 'a' : ''); for (let k = 0; k < 4; k++) { const near = k < (c * 5 + 2) % 5; p.oval(x, (near ? 71 : 85) + k * 9, 5.4, 4, near ? 'a' : ''); } }
  p.arrow(280, 80, 304, 80);
  // The shopkeeper, and an answer only when sure
  p.stroke([[322, 132], [352, 108], [382, 132], [352, 137], [322, 132]]); p.line(352, 108, 340, 134, 'n'); p.line(352, 108, 362, 135, 'n');
  p.stroke([[340, 137], [343, 150], [352, 155], [361, 150], [364, 137]]); p.stroke([[326, 190], [330, 168], [346, 157], [358, 157], [376, 168], [380, 190]]); p.stroke([[346, 157], [354, 170], [360, 157]], 'n'); p.line(354, 170, 354, 190, 'n');
  p.stroke([[322, 86], [312, 74], [312, 42], [326, 22], [356, 17], [386, 24], [396, 44], [394, 72], [378, 86], [350, 88], [340, 102], [340, 88], [322, 86]]);
  for (const x of [338, 354, 370]) p.oval(x, 54, 3, 3, 'a');
  p.word(20, 162, 'a messy sheet'); p.word(178, 152, 'code does the sums'); p.word(178, 178, 'not sure?', 'a'); p.word(178, 194, 'stay silent', 'a');
  ['+1', '0', '−1'].forEach((t, i) => { p.oval(26 + i * 38, 188, 13, 12, i === 1 ? 'a' : ''); p.word(19 + i * 38 + (i === 1 ? 3 : 0), 193, t, i === 1 ? 'a' : ''); });
  return p.done(404, 212);
};

const aabw = () => {
  const p = pen(2607);
  // Transactions stream in and pass a sieve
  const coin = (x: number, y: number, c = '') => { p.oval(x, y, 8, 8, c); p.rect(x - 2.6, y - 2.6, 5.2, 5.2, c); };
  [[14, 30], [34, 52], [12, 74], [36, 92], [16, 116], [40, 22], [38, 130]].forEach(([x, y], i) => { coin(x, y, i === 3 ? 'a' : ''); p.line(x + 11, y, x + 20, y, 'n'); });
  p.line(66, 12, 66, 146); p.line(74, 14, 74, 144); for (let i = 0; i < 11; i++) p.line(66, 18 + i * 12, 74, 22 + i * 12, 'n');
  const nodes: Pt[] = [[98, 34], [128, 18], [122, 70], [160, 48], [102, 108], [150, 104], [190, 26], [196, 78], [180, 128]];
  for (const [a, b, c] of [[0, 1], [0, 2], [1, 3], [2, 3], [2, 4], [2, 5], [3, 6], [4, 5], [5, 8], [3, 7, 1], [6, 7, 1], [8, 7, 1], [5, 7, 1]]) {
    const [x, y] = nodes[a], [x2, y2] = nodes[b], l = Math.hypot(x2 - x, y2 - y), u = (x2 - x) / l, v = (y2 - y) / l; p.line(x + u * 7, y + v * 7, x2 - u * 8, y2 - v * 8, c ? 'a' : 'n');
  }
  nodes.forEach(([x, y], i) => p.oval(x, y, 5.5, 5.5, i === 7 ? 'a' : '')); p.oval(196, 78, 14, 14, 'a'); p.oval(196, 78, 18, 17, 'a');
  // Three investigators bring what they find to one case file
  [['who', 16], ['to whom', 66], ['sanctions', 116]].forEach(([t, y]) => { const Y = +y; p.stroke([[232, Y + 2], [244, Y - 9], [256, Y + 2], [232, Y + 2]]); p.oval(244, Y + 7, 5, 5); p.stroke([[233, Y + 26], [237, Y + 15], [251, Y + 15], [255, Y + 26]]); p.dash(264, Y + 14, 293, 66 + (Y - 16) * 0.36, 'n'); p.word(t === 'who' ? 234 : t === 'to whom' ? 223 : 220, Y + 37, String(t)); });
  p.line(212, 66, 228, 34, 'a'); p.line(217, 79, 230, 80, 'a'); p.line(209, 92, 226, 126, 'a');
  p.shape([[298, 50], [320, 50], [325, 57], [350, 57], [350, 112], [298, 112]]); for (const y of [70, 80, 90, 100]) p.line(306, y, 342 - (y % 3) * 6, y, y === 80 ? 'a' : 'n');
  // The analyst signs it
  p.oval(374, 126, 11, 12); p.stroke([[364, 122], [368, 112], [380, 112], [385, 122]], 'n'); p.stroke([[350, 178], [353, 154], [368, 143], [380, 143], [394, 154], [397, 178]]); p.line(306, 178, 398, 178); p.line(312, 178, 312, 192); p.line(392, 178, 392, 192);
  p.arrow(326, 118, 338, 150); p.stroke([[318, 164], [325, 172], [342, 152]], 'a');
  p.word(8, 166, 'every payment'); p.word(112, 166, 'the odd one', 'a'); p.word(206, 194, 'a person decides', 'a'); p.word(300, 42, 'case file');
  return p.done(404, 212);
};

const muvi = () => {
  const p = pen(95);
  p.stroke([[12, 32], [32, 16], [52, 16], [72, 32], [52, 47], [32, 47], [12, 32]]); p.oval(42, 32, 10, 10, 'a'); p.oval(42, 32, 4, 4, 'a'); for (let i = 0; i < 6; i++) p.line(20 + i * 9, 21 - Math.sin(i / 1.6) * 6, 17 + i * 10, 13 - Math.sin(i / 1.6) * 7, 'n');
  p.rect(14, 68, 58, 36); p.line(22, 98, 31, 74); p.line(31, 74, 40, 98); p.line(26, 90, 36, 90); p.oval(52, 91, 6, 7); p.line(58, 83, 59, 98); p.line(18, 72, 68, 72, 'n');
  p.stroke([[34, 124], [34, 140], [42, 146], [50, 140], [50, 124], [42, 118], [34, 124]]); for (const y of [126, 132, 138]) p.line(35, y, 49, y, 'n'); p.stroke([[28, 134], [30, 148], [42, 154], [54, 148], [56, 134]]); p.line(42, 154, 42, 164); p.line(32, 165, 52, 165);
  p.word(84, 36, 'seen'); p.word(84, 92, 'written'); p.word(84, 146, 'said');
  p.stroke([[120, 32], [152, 36], [170, 64], [192, 80]], 'a'); p.stroke([[134, 88], [152, 88], [172, 86], [192, 86]], 'a'); p.stroke([[118, 142], [152, 136], [170, 108], [192, 92]], 'a');
  // Three reels; the moment that all searches agree on
  for (const [k, y] of [[0, 10], [1, 62], [2, 114]] as const) {
    p.line(200, y, 394, y); p.line(200, y + 44, 394, y + 44); for (let i = 0; i < 14; i++) { p.rect(204 + i * 13.8, y + 3, 5, 4, 'n'); p.rect(204 + i * 13.8, y + 37, 5, 4, 'n'); }
    for (let i = 0; i < 4; i++) {
      const x = 204 + i * 47, on = k === 1 && i === 1; p.rect(x, y + 10, 43, 24, on ? 'a' : 'n');
      if (on) { p.rect(x - 4, y + 6, 51, 32, 'a'); p.oval(x + 14, y + 19, 4, 4, 'a'); p.stroke([[x + 6, y + 33], [x + 9, y + 25], [x + 19, y + 25], [x + 22, y + 33]], 'a'); p.stroke([[x + 24, y + 33], [x + 32, y + 18], [x + 41, y + 33]], 'a'); }
      else if ((i + k) % 3 === 0) p.stroke([[x + 3, y + 32], [x + 13, y + 18], [x + 22, y + 28], [x + 30, y + 20], [x + 40, y + 32]], 'n'); else if ((i + k) % 3 === 1) { p.oval(x + 21, y + 19, 5, 5, 'n'); p.line(x + 10, y + 32, x + 33, y + 32, 'n'); } else p.hatch(x + 6, y + 14, 30, 16, 7);
    }
  }
  p.line(200, 176, 394, 176); for (let i = 0; i < 16; i++) p.line(202 + i * 12.6, 176, 202 + i * 12.6, i % 4 ? 180 : 184, 'n'); p.shape([[272, 168], [280, 168], [276, 176]], 'a'); p.dash(276, 164, 276, 106, 'a');
  p.word(248, 202, 'the moment', 'a'); p.word(12, 196, 'three searches, one ranking');
  return p.done(404, 212);
};

const signLanguage = () => {
  const p = pen(183);
  const joint = (x: number, y: number) => p.oval(x, y, 2.8, 2.8, 'a');
  // The signer: body and both hands become points
  p.oval(92, 34, 17, 20); p.stroke([[76, 28], [82, 14], [102, 13], [109, 28]]); p.line(84, 32, 88, 32); p.line(97, 32, 101, 32); p.stroke([[86, 43], [92, 46], [99, 43]]);
  p.stroke([[84, 53], [82, 62], [58, 70], [46, 92], [38, 122]]); p.stroke([[100, 53], [103, 62], [126, 70], [140, 92], [150, 108]]);
  p.line(60, 78, 64, 168, 'n'); p.line(124, 78, 121, 168, 'n'); p.stroke([[82, 62], [92, 74], [103, 62]], 'n');
  for (const [a, b] of [[[92, 62], [58, 74]], [[92, 62], [126, 74]], [[58, 74], [42, 112]], [[126, 74], [146, 108]], [[92, 62], [92, 140]]] as [Pt, Pt][]) p.line(...a, ...b, 'n');
  for (const [x, y] of [[92, 62], [58, 74], [126, 74], [42, 112], [146, 108], [92, 100], [92, 140]]) joint(x, y);
  const hand = (x: number, y: number, k: number, flip: number) => {
    const fingers: Pt[][] = [[[-22, -18], [-38, -36], [-49, -51]], [[-18, -52], [-24, -78], [-30, -110]], [[0, -56], [-1, -86], [-2, -120]], [[16, -52], [21, -80], [26, -110]], [[30, -42], [40, -63], [51, -88]]].map((f) => f.map(([a, b]) => [x + a * k * flip, y + b * k] as Pt));
    fingers.forEach((f) => { p.line(x, y, ...f[0], 'n'); f.forEach((a, i) => { joint(...a); if (f[i + 1]) p.line(...a, ...f[i + 1]); }); });
    for (let i = 1; i < 4; i++) p.line(...fingers[i][0], ...fingers[i + 1][0], 'n'); joint(x, y);
  };
  hand(34, 130, -0.42, 1); hand(160, 104, 0.62, 1);
  p.arrow(206, 86, 236, 86);
  // The sentence, and the loop that rewards a better one
  p.shape([[246, 46], [388, 42], [392, 122], [248, 124]]); p.line(252, 51, 384, 48, 'n'); p.line(256, 118, 386, 116, 'n');
  p.word(262, 78, 'morgen Regen', 'a'); p.line(262, 84, 356, 83, 'a'); p.word(262, 106, '(rain tomorrow)');
  p.stroke([[262, 28], [256, 18], [268, 10], [282, 14], [290, 6], [306, 10], [310, 20], [322, 24], [316, 33], [268, 33], [262, 28]]); for (let i = 0; i < 5; i++) p.line(272 + i * 10, 36, 269 + i * 10, 42, 'n');
  p.stroke([[352, 130], [350, 160], [300, 172], [230, 168], [206, 140], [208, 118]], 'a'); p.stroke([[202, 127], [208, 116], [214, 127]], 'a'); p.oval(292, 170, 13, 13, 'a'); p.word(288, 175, '+', 'a');
  p.word(222, 202, 'a better sentence is rewarded', 'a'); p.word(40, 202, 'body and hands');
  return p.done(404, 212);
};

const sorcerer = () => {
  const p = pen(12), x = 12, y = 12, s = 38;
  p.rect(x - 4, y - 4, s * 4 + 8, s * 4 + 8, 'n'); p.rect(x, y, s * 4, s * 4); p.rect(x + s, y + s, s * 2, s * 2, 'a');
  for (const k of [1, 2, 3]) { p.line(x + k * s, y, x + k * s, y + s); p.line(x + k * s, y + 3 * s, x + k * s, y + 4 * s); p.line(x, y + k * s, x + s, y + k * s); p.line(x + 3 * s, y + k * s, x + 4 * s, y + k * s); }
  const star = (a: number, b: number, r: number, c = 'a') => { for (let i = 0; i < 4; i++) { const t = (i * Math.PI) / 4, k = i % 2 ? r * 0.62 : r; p.line(a - Math.cos(t) * k, b - Math.sin(t) * k, a + Math.cos(t) * k, b + Math.sin(t) * k, c, 0.2); } };
  // Yin and yang at the centre, stars and notes in the twelve houses
  const cx = x + 2 * s, cy = y + 2 * s; p.oval(cx, cy, 27, 27, 'a'); p.stroke([[cx, cy - 27], [cx + 13, cy - 20], [cx + 13, cy - 6], [cx, cy], [cx - 13, cy + 6], [cx - 13, cy + 20], [cx, cy + 27]], 'a'); p.oval(cx, cy - 13, 3, 3, 'a'); p.oval(cx, cy + 13, 3, 3, 'a');
  for (const [a, b] of [[0, 0], [1, 0], [2, 0], [3, 0], [3, 1], [3, 2], [3, 3], [2, 3], [1, 3], [0, 3], [0, 2], [0, 1]]) { const u = x + a * s, v = y + b * s; if ((a * 3 + b) % 2) star(u + 11, v + 11, 5.5); for (let i = 0; i < 3; i++) p.line(u + 7 + i * 2, v + 21 + i * 5, u + 29 - i * 5, v + 21 + i * 5, 'n', 0.4); }
  p.arrow(174, 88, 200, 88);
  // A tarot card, then the reading written out on a scroll
  p.shape([[208, 34], [262, 30], [268, 136], [212, 140]]); p.shape([[212, 38], [258, 35], [263, 132], [217, 135]], 'n'); p.stroke([[244, 52], [230, 56], [228, 72], [240, 80], [250, 76], [238, 72], [236, 60], [244, 52]], 'a'); star(249, 60, 5); star(226, 92, 4); p.stroke([[218, 124], [228, 104], [238, 116], [248, 100], [261, 122]]); p.line(219, 128, 261, 126, 'n');
  p.stroke([[282, 26], [276, 20], [282, 13], [386, 11], [394, 18], [388, 25], [282, 26]]); p.line(286, 26, 288, 152); p.line(384, 25, 386, 150); p.stroke([[282, 152], [276, 158], [283, 166], [390, 164], [396, 157], [389, 150], [282, 152]]);
  for (let i = 0; i < 9; i++) p.stroke([[296, 42 + i * 12], [312, 39 + i * 12], [330, 43 + i * 12], [352, 40 + i * 12], [376 - (i % 3) * 13, 42 + i * 12]], i === 4 ? 'a' : 'n');
  p.word(20, 192, 'code draws the chart,'); p.word(206, 192, 'the model explains it', 'a');
  return p.done(404, 206);
};

// Side projects: an obstacle course, a heart of particles, a report from the cloud.
const side = () => {
  const p = pen(77);
  p.stroke([[6, 160], [30, 150], [52, 158], [80, 146], [112, 154], [128, 148]]); p.stroke([[6, 172], [34, 164], [58, 171], [92, 160], [128, 164]], 'n');
  for (const [x, y] of [[26, 150], [84, 146]]) { p.line(x - 14, y, x - 14, y - 62); p.line(x + 16, y, x + 16, y - 62); p.stroke([[x - 20, y - 62], [x, y - 70], [x + 22, y - 62]]); p.rect(x - 8, y - 56, 18, 18, 'a'); p.word(x - 3, y - 42, '?', 'a'); }
  p.oval(56, 122, 9, 11); p.oval(53, 119, 1, 1); p.oval(59, 119, 1, 1); p.line(48, 128, 40, 122); p.line(64, 128, 72, 120); p.line(52, 133, 48, 143); p.line(60, 133, 66, 141); p.dash(20, 60, 52, 104, 'n');
  p.word(24, 192, 'ten trick stages');
  for (let i = 0; i < 96; i++) { const t = (i / 96) * Math.PI * 2, k = 1 - (i % 3) * 0.2 - p.random() * 0.08, hx = 16 * Math.sin(t) ** 3, hy = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t); p.oval(204 + hx * 3.1 * k, 92 - hy * 3.1 * k, 1.4, 1.4, i % 3 ? 'a' : ''); }
  for (let i = 0; i < 22; i++) p.oval(148 + p.random() * 112, 22 + p.random() * 132, 0.9, 0.9, 'n');
  p.word(162, 192, 'a heart of stars');
  p.stroke([[334, 72], [314, 64], [286, 68], [286, 156], [314, 152], [334, 160], [354, 152], [386, 156], [386, 68], [356, 64], [334, 72]]); p.line(334, 72, 334, 160);
  for (let i = 0; i < 6; i++) { p.line(294, 82 + i * 11, 326, 80 + i * 11, 'n'); if (i > 2) p.line(343, 80 + i * 11, 377, 82 + i * 11, 'n'); } p.rect(344, 78, 32, 24, 'a'); p.stroke([[347, 99], [356, 88], [364, 96], [373, 84]], 'a');
  p.stroke([[312, 46], [304, 38], [314, 28], [326, 31], [334, 20], [350, 24], [354, 34], [366, 38], [358, 47], [312, 46]]); p.arrow(336, 50, 336, 64);
  p.word(292, 192, 'the internship');
  return p.done(400, 204);
};

// Terraced fields under a sky that is already a network.
const field = () => {
  const p = pen(36);
  for (let i = 0; i < 7; i++) {
    const y = 122 + i * i * 1.5 + i * 5;
    p.stroke(Array.from({ length: 19 }, (_, k): Pt => [k * 20, y + Math.sin(k * 0.5 + i * 0.9) * (4 + i * 1.6) + p.off(0.8)]), i % 3 === 1 ? 'a' : '');
  }
  for (let i = 0; i < 26; i++) { const x = 8 + i * 13.6, y = 200 + p.off(12); p.stroke([[x, y], [x + 2, y - 8], [x + 6, y - 14]]); p.stroke([[x, y], [x - 1, y - 9], [x - 5, y - 13]]); }
  const sky: Pt[] = [[40, 52], [84, 24], [118, 70], [160, 34], [196, 84], [232, 22], [268, 62], [318, 36], [300, 92]];
  for (const [a, b] of [[0, 1], [0, 2], [1, 3], [2, 3], [2, 4], [3, 5], [4, 6], [5, 6], [5, 7], [6, 7], [6, 8], [4, 8]]) p.line(...sky[a], ...sky[b], 'n');
  sky.forEach(([x, y], i) => p.oval(x, y, 3.6, 3.6, i % 3 ? '' : 'a'));
  return p.done(360, 236);
};

export const sketches: Record<string, Sketch> = {
  cover: cover(), field: field(), side: side(), 'student-card': studentCard(), 'deepfake-detection': deepfake(), beliefmem: beliefmem(), clausebid: clausebid(),
  socai: socai(), aabw: aabw(), 'muvi-search': muvi(), 'sign-language': signLanguage(), sorcererxstreme: sorcerer(),
};
