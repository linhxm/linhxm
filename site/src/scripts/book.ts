// An old book made of real page elements. Text is cut into pages that fit the screen, and a turning
// leaf is a chain of pieces, each bent a little more than the last, so the paper curls.
import gsap from 'gsap';

const $ = <T extends HTMLElement>(q: string, from: ParentNode = document) => from.querySelector<T>(q)!;
const book = $('#book'), stage = $('#stage'), source = $('#source'), layer = $('.leaves', book), menu = $('.menu');
const slot = { left: $('.slot.left', book), right: $('.slot.right', book) };
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const sections = [...source.querySelectorAll<HTMLElement>('section')];

let pages: HTMLElement[] = [], starts: Record<string, number> = {};
let W = 0, H = 0, single = false;
let at = 0; // the open spread, or the page on a narrow screen

/* ---------- Cutting the text into pages ---------- */

const el = (cls: string, html = '') => { const d = document.createElement('div'); d.className = cls; d.innerHTML = html; return d; };
const heading = (n: Element | null) => !!n && /^H[2-6]$/.test(n.tagName);

// Moves the end of a paragraph, list or table that does not fit into a copy of itself.
const split = (block: HTMLElement, fits: () => boolean): HTMLElement | null => {
  const rest = block.cloneNode(false) as HTMLElement;
  if (/^(UL|OL|TABLE|DL)$/.test(block.tagName)) {
    const body = block.tagName === 'TABLE' ? $('tbody', block) : block;
    const items = [...body.children];
    let target: HTMLElement = rest;
    if (block.tagName === 'TABLE') { const head = block.querySelector('thead'); if (head) rest.append(head.cloneNode(true)); target = document.createElement('tbody'); rest.append(target); }
    while (!fits() && items.length > 1) target.prepend(items.pop()!);
    // No table leaves a single row behind on either page.
    if (block.tagName === 'TABLE' && target.children.length === 1 && items.length > 2) target.prepend(items.pop()!);
    if (fits() && target.children.length && (block.tagName !== 'TABLE' || items.length > 1)) {
      if (block.tagName === 'OL') (rest as HTMLOListElement).start = ((block as HTMLOListElement).start || 1) + items.length;
      return rest;
    }
    items.forEach((i) => body.append(i)); [...target.children].forEach((i) => body.append(i));
    return null;
  }
  if (block.tagName !== 'P' || block.className) return null;
  // Words keep the tag they came in (bold, link), so any cut leaves valid text on both sides.
  const words = [...block.childNodes].flatMap((node) => (node.textContent ?? '').split(/(?<=\s)/).map((text) => ({ text, tag: node.nodeType === 1 ? (node as Element) : null })));
  const fill = (into: HTMLElement, part: typeof words) => {
    into.textContent = '';
    let tag: Element | null = null, box: Node = into;
    for (const w of part) {
      if (w.tag !== tag || (!tag && box !== into)) { tag = w.tag; box = tag ? into.appendChild(tag.cloneNode(false)) : into; }
      box.appendChild(document.createTextNode(w.text));
    }
    into.normalize();
  };
  let low = 0, high = words.length;
  while (low < high) { const mid = (low + high + 1) >> 1; fill(block, words.slice(0, mid)); if (fits()) low = mid; else high = mid - 1; }
  if (low < 14 || words.length - low < 6) { fill(block, words); return null; }
  fill(block, words.slice(0, low)); fill(rest, words.slice(low)); rest.classList.add('cont');
  return rest;
};

// On two pages each section is one page, so a project is always a spread: its story on the left, the
// analysis on the right. On a phone a section runs over as many pages as it needs.
const paginate = () => {
  pages = []; starts = {};
  const bench = el(single ? 'bench single' : 'bench'); document.body.append(bench);
  const add = (section: HTMLElement) => {
    const { kind, label } = section.dataset, bound = kind === 'cover' || (kind === 'lining' && !single);
    const page = el(`page ${kind}${bound ? '' : ' paper'}`), text = el('text');
    page.append(text); bench.replaceChildren(page); pages.push(page);
    page.dataset.label = label;
    if (!bound) page.append(el('folio', `<span>${label}</span><b>${pages.length - 1}</b>`));
    return text;
  };
  // Alone on a phone, the reader meets the person first and then the contact details.
  const order = single ? sections.map((s) => (s.dataset.id === 'contact' ? 'about' : s.dataset.id === 'about' ? 'contact' : '')).map((id, i) => (id ? sections.find((s) => s.dataset.id === id)! : sections[i])) : sections;
  for (const section of order) {
    if (section.dataset.id) starts[section.dataset.id] = pages.length;
    const { kind } = section.dataset, first = pages.length, blocks = () => [...section.children].map((c) => c.cloneNode(true) as HTMLElement);
    let text = add(section), queue = blocks();
    const full = () => text.scrollHeight > text.clientHeight + 1;
    if (!single || kind === 'cover' || kind === 'lining') {
      text.append(...queue);
      if (kind === 'cover' || kind === 'lining') continue;
      // Set the type as large as the page allows, within limits.
      const [most, least] = kind === 'detail' ? [Math.min(15, Math.max(12.75, H * 0.0215)), 10.75] : [Math.min(16, Math.max(13.5, H * 0.0232)), 11.5];
      const page = pages[pages.length - 1];
      const fit = () => { for (let size = most; ; size -= 0.25) { page.style.fontSize = `${size}px`; if (!full() || size <= least) return size; } };
      // The drawing under the portrait gives way when it would make the text too small.
      const extra = text.querySelector('.facts + .sketch');
      if (fit() < 12.75 && extra) { extra.remove(); fit(); }
      if (full()) page.classList.add('long');
      continue;
    }
    const flow = (shrink: number) => {
      const size = () => { if (shrink) { const page = pages[pages.length - 1]; page.style.fontSize = `${parseFloat(getComputedStyle(page).fontSize) - shrink}px`; } };
      size();
      while (queue.length) {
        const block = queue.shift()!;
        text.append(block);
        if (!full()) continue;
        const rest = split(block, () => !full());
        if (rest) queue.unshift(rest);
        else if (text.children.length > 1) {
          const move = [block];
          while (heading(text.children[text.children.length - move.length - 1]) && text.children.length > move.length + 1) move.unshift(text.children[text.children.length - move.length - 1] as HTMLElement);
          move.forEach((m) => m.remove()); queue.unshift(...move);
        } else continue; // Taller than a page on its own: nothing better to do.
        if (queue.length) { text = add(section); size(); }
      }
      return pages.length - first;
    };
    // A last page with only a line or two on it is worth slightly smaller type.
    const count = flow(0), end = text.lastElementChild!;
    const used = (end.getBoundingClientRect().bottom - text.getBoundingClientRect().top) / text.clientHeight;
    const again = (shrink: number) => { pages.length = first; text = add(section); queue = blocks(); return flow(shrink); };
    if (count > 1 && used < 0.25 && again(0.5) >= count && again(1) >= count) again(0);
  }
  bench.remove();
  pages.forEach((page, i) => {
    page.classList.add(!single && i % 2 ? 'verso' : 'recto');
    page.querySelectorAll<HTMLElement>('[data-page]').forEach((b) => (b.textContent = String(starts[b.dataset.page!])));
  });
};

const measure = () => {
  const vw = innerWidth, vh = innerHeight, flat = vh < 480; // a phone on its side
  single = vw < 820 || vw < vh || flat;
  if (single) { H = vh - (flat ? 84 : 156); W = Math.min(vw - (flat ? 280 : 30), flat ? 640 : 560); H = Math.min(H, W * 1.75); }
  // Wide windows keep room for the painting on both sides.
  else { H = Math.min(vh - 134, 860); W = Math.min(H * 0.86, (vw - 190) / 2, Math.max((vw - vh * 0.72) / 2, H * 0.72)); }
  W = Math.floor(W / 2) * 2; H = Math.floor(H);
  // The room beside the book; too little of it and the sketches stay away.
  const margin = Math.floor((vw - (single ? W : 2 * W)) / 2);
  document.documentElement.style.setProperty('--m', `${margin}px`); document.documentElement.classList.toggle('slim', margin < 130);
  document.documentElement.style.setProperty('--w', `${W}px`); document.documentElement.style.setProperty('--h', `${H}px`);
  book.classList.toggle('single', single);
};

/* ---------- Showing a spread ---------- */

const last = () => (single ? pages.length - 1 : (pages.length - 1) / 2);
const left = (s: number) => (single ? undefined : pages[2 * s - 1]);
const right = (s: number) => (single ? pages[s] : pages[2 * s]);
const spreadOf = (page: number) => (single ? page : Math.ceil(page / 2));
const put = (where: HTMLElement, page?: HTMLElement) => { if (where.firstChild !== page || !page) where.replaceChildren(...(page ? [page] : [])); };
const shift = (s: number) => (single || s > 0 ? 0 : -W / 2);

const sectionAt = (s: number) => {
  const page = single ? s : 2 * s;
  return Object.entries(starts).filter(([, p]) => p <= page).sort((a, b) => b[1] - a[1])[0]?.[0] ?? 'cover';
};

// Margin sketches: the ones of the page being left are taken back, then the next ones are drawn.
const scenes = [...document.querySelectorAll<HTMLElement>('.scene')];
const sceneOf = (s: number) => sections.find((x) => x.dataset.id === sectionAt(s))!.dataset.scene;
const paint = (from: number, to: number, q: number) => {
  const old = sceneOf(from), next = sceneOf(to);
  for (const x of scenes) {
    const id = x.dataset.scene, d = id === next ? (old === next ? 1 : Math.max(0, (q - 0.35) / 0.65)) : id === old ? Math.max(0, 1 - q / 0.4) : 0;
    if (x.dataset.d === d.toFixed(3)) continue;
    x.dataset.d = d.toFixed(3); x.style.setProperty('--d', d.toFixed(3)); x.style.visibility = d ? 'visible' : 'hidden';
  }
};

// The menu follows the reader.
const scenery = (s: number) => {
  const section = sections.find((x) => x.dataset.id === sectionAt(s))!, { id, chapter } = section.dataset;
  menu.querySelectorAll<HTMLElement>('[data-chapter]').forEach((x) => { x.classList.toggle('on', s > 0 && x.dataset.chapter === chapter); if (s > 0 && x.dataset.chapter === chapter) x.setAttribute('aria-current', 'true'); else x.removeAttribute('aria-current'); });
  const row = menu.querySelector<HTMLElement>('.big')!, here = row.querySelector<HTMLElement>('.on');
  if (here) row.scrollTo({ left: here.offsetLeft - (row.clientWidth - here.offsetWidth) / 2, behavior: calm ? 'auto' : 'smooth' });
  menu.querySelectorAll<HTMLElement>('.unroll ul').forEach((x) => x.classList.toggle('on', s > 0 && x.dataset.of === chapter));
  menu.querySelectorAll<HTMLElement>('.unroll a').forEach((x) => {
    const on = x.dataset.go === id; x.classList.toggle('on', on);
    if (on) { const list = x.closest('ul')!; list.scrollTo({ left: x.offsetLeft - (list.clientWidth - x.offsetWidth) / 2, behavior: calm ? 'auto' : 'smooth' }); }
  });
};

const furniture = (s: number) => {
  const total = last(), read = total ? s / total : 0;
  book.style.setProperty('--read', read.toFixed(3));
  book.classList.toggle('closed', s === 0);
  $<HTMLButtonElement>('#prev').disabled = s === 0; $<HTMLButtonElement>('#next').disabled = s === total;
  const a = left(s), b = right(s), first = pages.indexOf(a ?? b), name = b.dataset.label === a?.dataset.label || !a || b.classList.contains('detail') ? b.dataset.label : `${a.dataset.label}, ${b.dataset.label}`;
  $('#where').innerHTML = s === 0 ? 'Open the book' : `<span>${name}</span> ${a ? `${first}–${first + 1}` : first} / ${pages.length - 1}`;
  $('.live').textContent = s === 0 ? 'Cover' : `${name}, page ${first}`;
};

const show = (s: number) => {
  at = s; scenery(s); paint(s, s, 1);
  // A drawing is wiped when its page is left, and drawn again on the next visit.
  pages.forEach((p) => { if (p !== left(s) && p !== right(s)) p.classList.remove('seen'); });
  put(slot.left, left(s)); put(slot.right, right(s)); layer.replaceChildren(); document.documentElement.classList.remove('flipping');
  book.style.setProperty('--shade', '0');
  furniture(s);
  gsap.set(book, { x: shift(s) });
  // Drawings are inked once their page lies flat.
  requestAnimationFrame(() => requestAnimationFrame(() => [left(s), right(s)].forEach((p) => p?.classList.add('seen'))));
};

/* ---------- The turning leaf ---------- */

// The leaf is cut along rays from a point below the fold, and each piece turns about its own ray.
// That is how a sheet rolls into a cone: the lower corner comes up first and the top follows it.
type Leaf = { root: HTMLElement; strips: HTMLElement[]; shades: HTMLElement[]; p: number; order: number; count: number; forward: boolean };
type Turn = { leaves: Leaf[]; from: number; to: number; forward: boolean; path: number[] };
let turn: Turn | null = null, motion: gsap.core.Timeline | null = null, queued: number | null = null;

const LAG = 0.85; // how far the corner runs ahead of the fold
const apex = () => H * 1.42;
const widest = () => Math.atan(W / (apex() - H));
const swing = (t: number) => { t = Math.min(1, Math.max(0, t)); return 180 * t * t * (3 - 2 * t); };
// Angle of the paper at `u`, from 0 at the fold to 1 at the lower corner.
const angleAt = (p: number, u: number, forward: boolean) => (forward ? swing(p * (1 + LAG) - LAG * (1 - u)) : 180 - swing((1 - p) * (1 + LAG) - LAG * (1 - u)));

type Point = [number, number];
// The part of a shape where side(point) is positive.
const cut = (shape: Point[], side: (p: Point) => number) => shape.flatMap((p, i) => {
  const q = shape[(i + 1) % shape.length], a = side(p), b = side(q), out: Point[] = a >= 0 ? [p] : [];
  if (a >= 0 !== b >= 0) { const k = a / (a - b); out.push([p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k]); }
  return out;
});

// A page as the moving leaf carries it: each colour of a drawing is one path, because every piece holds a copy.
const light = (page?: HTMLElement) => {
  if (!page) return el('page paper verso');
  const copy = page.cloneNode(true) as HTMLElement;
  copy.querySelectorAll('.sketch svg').forEach((svg) => {
    const inks = new Map<string, SVGPathElement>();
    svg.querySelectorAll('path').forEach((path) => {
      const ink = path.getAttribute('class') ?? '', same = inks.get(ink);
      if (same) { same.setAttribute('d', same.getAttribute('d')! + path.getAttribute('d')); path.remove(); } else { inks.set(ink, path); path.removeAttribute('pathLength'); }
    });
  });
  copy.setAttribute('aria-hidden', 'true'); copy.inert = true;
  return copy;
};

const makeLeaf = (front: HTMLElement, back: HTMLElement | undefined, order: number, count: number, forward: boolean): Leaf => {
  const n = count > 1 ? 7 : single ? 10 : 14, ay = apex(), step = widest() / n, deg = 180 / Math.PI;
  const root = el('leaf'), strips: HTMLElement[] = [], shades: HTMLElement[] = [];
  const sheets = [['front', light(front)], ['back', light(back)]] as const;
  let parent = root;
  for (let i = 0; i < n; i++) {
    const strip = el('strip'), from = i * step, to = (i + 1) * step;
    strip.style.transformOrigin = `0 ${ay}px`;
    // Distance from a ray; each piece runs a little under the next one, so no gap shows.
    const beyond = (angle: number) => ([x, y]: Point) => x * Math.cos(angle) - (ay - y) * Math.sin(angle);
    let shape: Point[] = [[0, 0], [W, 0], [W, H], [0, H]];
    if (i) shape = cut(shape, beyond(from));
    if (i < n - 1) shape = cut(shape, (p) => 1.6 - beyond(to)(p));
    const xs = shape.map((p) => p[0]), ys = shape.map((p) => p[1]);
    const left = Math.floor(Math.min(...xs)), top = Math.floor(Math.min(...ys)), wide = Math.ceil(Math.max(...xs)) - left, tall = Math.ceil(Math.max(...ys)) - top;
    for (const [side, page] of sheets) {
      const face = el(`face ${side}`), copy = page.cloneNode(true) as HTMLElement, shade = el('shade');
      const mirror = side === 'back';
      face.style.cssText = `left:${left}px;top:${top}px;width:${wide}px;height:${tall}px;clip-path:polygon(${shape.map(([x, y]) => `${(mirror ? left + wide - x : x - left).toFixed(2)}px ${(y - top).toFixed(2)}px`).join()})`;
      copy.style.left = `${mirror ? left + wide - W : -left}px`; copy.style.top = `${-top}px`;
      shade.style.setProperty('--at', `${mirror ? left + wide : -left}px ${ay - top}px`);
      shade.style.setProperty('--from', `${(mirror ? -to : from) * deg}deg`); shade.style.setProperty('--span', `${step * deg}deg`);
      face.append(copy, shade); strip.append(face); shades.push(shade);
    }
    parent.append(strip); strips.push(strip); parent = strip;
  }
  return { root, strips, shades, p: 0, order, count, forward };
};

const dim = (angle: number) => Math.sin((angle * Math.PI) / 180);
const bendLeaf = (leaf: Leaf) => {
  const { p, strips, shades, order, count, forward } = leaf, n = strips.length, step = widest() / n;
  let before = 0;
  for (let i = 0; i < n; i++) {
    const angle = angleAt(p, (i + 0.5) / n, forward), ray = i * step;
    strips[i].style.transform = `rotate3d(${Math.sin(ray).toFixed(5)},${(-Math.cos(ray)).toFixed(5)},0,${(angle - before).toFixed(3)}deg)`;
    before = angle;
    // Paper standing up goes dim. The shade follows the rays, so it runs on smoothly from piece to piece.
    const near = dim(angleAt(p, i / n, forward)), far = dim(angleAt(p, (i + 1) / n, forward));
    shades[i * 2].style.setProperty('--a', (near * 0.42).toFixed(3)); shades[i * 2].style.setProperty('--b', (far * 0.42).toFixed(3));
    shades[i * 2 + 1].style.setProperty('--a', (far * 0.3).toFixed(3)); shades[i * 2 + 1].style.setProperty('--b', (near * 0.3).toFixed(3));
  }
  leaf.root.style.transform = `translateZ(${((count - order) * (1 - p) + (order + 1) * p) * 0.7}px)`;
};

// Where the lower corner is, from 1 (right edge) to -1 (left edge), as the leaf turns; used to follow the hand.
const cornerPath = (forward: boolean) => {
  const n = 14, step = widest() / n;
  return Array.from({ length: 61 }, (_, k) => {
    let [x, y, z] = [W, H - apex(), 0];
    for (let i = n - 1; i >= 0; i--) {
      const turnBy = ((angleAt(k / 60, (i + 0.5) / n, forward) - (i ? angleAt(k / 60, (i - 0.5) / n, forward) : 0)) * Math.PI) / 180;
      const ux = Math.sin(i * step), uy = -Math.cos(i * step), c = Math.cos(turnBy), s = Math.sin(turnBy), dot = (ux * x + uy * y) * (1 - c);
      [x, y, z] = [x * c + uy * z * s + ux * dot, y * c - ux * z * s + uy * dot, z * c + (ux * y - uy * x) * s];
    }
    return x / W;
  });
};

const render = () => {
  if (!turn) return;
  turn.leaves.forEach(bendLeaf);
  const p = turn.leaves.reduce((sum, l) => sum + l.p, 0) / turn.leaves.length;
  book.style.setProperty('--shade', Math.sin(Math.PI * p).toFixed(3)); book.style.setProperty('--turned', p.toFixed(3));
  paint(turn.from, turn.to, turn.forward ? p : 1 - p);
  const low = Math.min(turn.from, turn.to);
  if (low === 0 && !single) { const e = p * p * (3 - 2 * p); gsap.set(book, { x: (-W / 2) * (1 - e) }); }
};

const begin = (to: number) => {
  const forward = to > at, low = Math.min(at, to), high = Math.max(at, to);
  const count = Math.min(high - low, 4);
  const path = Array.from({ length: count + 1 }, (_, i) => Math.round(low + ((high - low) * i) / count));
  const leaves = path.slice(0, -1).map((s, i) => makeLeaf(right(s), left(path[i + 1]), i, count, forward));
  leaves.forEach((l) => { l.p = forward ? 0 : 1; layer.append(l.root); });
  turn = { leaves, from: at, to, forward, path: cornerPath(forward) };
  render();
  put(slot.left, left(low)); put(slot.right, right(high));
  book.classList.toggle('closed', low === 0);
  document.documentElement.classList.add('flipping');
};

const settle = (complete: boolean) => {
  if (!turn) return;
  const { leaves, forward, from, to } = turn;
  if (complete) { scenery(to); book.classList.remove('new'); }
  const goal = forward === complete ? 1 : 0;
  const ordered = forward ? leaves : [...leaves].reverse();
  motion?.kill();
  motion = gsap.timeline({ onUpdate: render, onComplete: () => {
    turn = null; motion = null; show(complete ? to : from);
    if (complete) remember();
    if (queued !== null) { const next = queued; queued = null; go(next); }
  } });
  ordered.forEach((leaf, i) => {
    const travel = Math.abs(goal - leaf.p);
    motion!.to(leaf, { p: goal, duration: Math.max(0.4, 1.6 * Math.sqrt(travel)), ease: travel > 0.9 ? 'sine.inOut' : 'sine.out' }, i * 0.14);
  });
};

const remember = () => {
  const id = sectionAt(at);
  history.replaceState(null, '', at ? `#${id}` : location.pathname + location.search);
};

const go = (to: number) => {
  to = Math.max(0, Math.min(last(), to));
  if (turn && motion) { if (to !== turn.to) queued = to; motion.timeScale(2.2); return; }
  if (turn && !motion) return; // being held by hand
  if (to === at) return;
  if (calm) { show(to); remember(); return; }
  begin(to); settle(true);
};
// Several quick presses add up.
const step = (by: number) => go((queued ?? turn?.to ?? at) + by);
const open = (id: string) => { if (id in starts) go(spreadOf(starts[id])); };

/* ---------- Hands ---------- */

$('#prev').onclick = () => step(-1);
$('#next').onclick = () => step(1);
$('#where').onclick = () => (at === 0 ? step(1) : open('contents'));
addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const act: Record<string, () => void> = { ArrowRight: () => step(1), PageDown: () => step(1), ArrowLeft: () => step(-1), PageUp: () => step(-1), Home: () => go(0), End: () => go(last()) };
  if (act[e.key]) { e.preventDefault(); act[e.key](); }
});
for (const place of [book, menu]) place.addEventListener('click', (e) => {
  const link = (e.target as Element).closest<HTMLElement>('[data-go]');
  if (link) { e.preventDefault(); open(link.dataset.go!); }
});

// Position across the open book, from -1 (outer left edge) through 0 (the fold) to 1 (outer right edge).
const across = (x: number) => { const box = stage.getBoundingClientRect(), fold = single ? box.left + (box.width - W) / 2 : box.left + box.width / 2 + (at === 0 && !turn ? -W / 2 : 0); return (x - fold) / W; };
const progress = (x: number) => { const path = turn!.path; return path.reduce((best, v, k) => (Math.abs(v - x) < Math.abs(path[best] - x) ? k : best), 0) / (path.length - 1); };
const side = (e: PointerEvent): 1 | -1 | 0 => {
  const x = across(e.clientX), box = stage.getBoundingClientRect();
  if (Math.abs(e.clientY - box.top - box.height / 2) > H / 2) return 0;
  // With a mouse the zone reaches a little past the page, where the arrow is.
  const mouse = e.pointerType === 'mouse', zone = mouse ? 0.15 : 1, past = mouse ? 0.12 : 0.04;
  if (at === 0) return x > 0 && x < 1 + past ? 1 : 0;
  if (single) return x > 1 - zone && x < 1 + past ? 1 : x > -past && x < zone ? -1 : 0;
  return x > 1 - zone && x < 1 + past ? 1 : x < zone - 1 && x > -1 - past ? -1 : 0;
};

let hand: { x: number; y: number; dir: 1 | -1 | 0; moved: boolean; last: number; speed: number; time: number } | null = null;
const menuPreview = (id?: string) => menu.querySelectorAll<HTMLElement>('.unroll ul').forEach((x) => x.classList.toggle('peek', !!id && x.dataset.of === id));
// A faint arrow beside the page says that it can be turned.
const point = (dir: 1 | -1 | 0) => {
  stage.classList.toggle('grab', !!dir && can(dir));
  book.classList.toggle('to-right', dir === 1 && can(1)); book.classList.toggle('to-left', dir === -1 && can(-1));
};
const can = (dir: number) => at + dir >= 0 && at + dir <= last();

stage.addEventListener('pointerdown', (e) => {
  if (e.button || calm || (e.target as Element).closest('a,button')) return;
  if (turn) return;
  const dir = side(e);
  if (!dir) return;
  if (e.pointerType === 'mouse') e.preventDefault();
  hand = { x: e.clientX, y: e.clientY, dir: e.pointerType === 'mouse' && can(dir) ? dir : 0, moved: false, last: e.clientX, speed: 0, time: e.timeStamp };
});
addEventListener('pointermove', (e) => {
  if (!hand) {
    if (e.pointerType === 'mouse' && !turn) point(stage.contains(e.target as Node) ? side(e) : 0);
    return;
  }
  const dx = e.clientX - hand.x;
  if (!hand.moved) {
    if (Math.abs(dx) < 7 || Math.abs(dx) < Math.abs(e.clientY - hand.y)) return;
    if (!hand.dir || (e.pointerType !== 'mouse')) hand.dir = dx < 0 ? 1 : -1;
    if (!can(hand.dir)) { hand = null; return; }
    hand.moved = true;
    if (!turn) begin(at + hand.dir);
    motion?.kill(); motion = null;
    document.documentElement.classList.add('turning');
  }
  hand.speed = (e.clientX - hand.last) / Math.max(1, e.timeStamp - hand.time); hand.last = e.clientX; hand.time = e.timeStamp;
  const leaf = turn!.leaves[0];
  // By mouse the page's edge stays under the pointer; by finger the swipe distance turns it.
  const goal = e.pointerType === 'mouse' && !single ? progress(across(e.clientX)) : Math.max(0, Math.min(1, (hand.dir > 0 ? 0 : 1) - dx / (W * (single ? 1.15 : 1.7))));
  gsap.to(leaf, { p: goal, duration: 0.25, ease: 'power2.out', overwrite: true, onUpdate: render });
});
const release = (e: PointerEvent) => {
  if (!hand) return;
  const { dir, moved, speed, time } = hand; hand = null;
  document.documentElement.classList.remove('turning');
  if (!moved) {
    if (e.type === 'pointercancel') return;
    // A plain click or tap on the edge turns the page.
    const way = side(e), x = across(e.clientX);
    const tap = e.pointerType === 'mouse' ? way : at === 0 ? 1 : single ? (x > 0.8 ? 1 : x < 0.2 ? -1 : 0) : x > 0.8 ? 1 : x < -0.8 ? -1 : 0;
    if (!tap || !can(tap)) return;
    step(tap);
    return;
  }
  gsap.killTweensOf(turn!.leaves[0]);
  const p = turn!.leaves[0].p, done = dir > 0 ? p : 1 - p;
  settle(e.timeStamp - time < 120 && Math.abs(speed) > 0.45 ? Math.sign(speed) === -dir : done > 0.45);
};
addEventListener('pointerup', release); addEventListener('pointercancel', release);
document.documentElement.addEventListener('pointerleave', () => { if (!hand) point(0); });

/* ---------- Start ---------- */

const build = () => {
  measure(); paginate();
};
// Pointing at a chapter shows what is in it before going there.
menu.querySelectorAll<HTMLElement>('.big a').forEach((a) => a.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') menuPreview(a.dataset.chapter); }));
menu.addEventListener('pointerleave', () => menuPreview());
await Promise.all(['400 16px "Old Standard TT"', 'italic 400 16px "Old Standard TT"', '700 16px "Old Standard TT"', '400 16px "Charm"'].map((f) => document.fonts.load(f, 'Nguyễn Văn Linh'))).catch(() => {});
build();
const wanted = location.hash.slice(1);
show(wanted in starts ? spreadOf(starts[wanted]) : 0);
document.documentElement.classList.add('ready'); book.classList.add('new');
if (!calm) {
  const ink = { q: 0 }, first = scenes.find((x) => x.dataset.scene === sceneOf(at))!;
  gsap.to(ink, { q: 1, duration: 1.8, ease: 'sine.inOut', onUpdate: () => { if (!turn && first.dataset.scene === sceneOf(at)) first.style.setProperty('--d', ink.q.toFixed(3)); } });
  first.style.setProperty('--d', '0');
  gsap.from(stage, { y: 90, rotation: -3, opacity: 0, duration: 1.2, ease: 'back.out(1.5)', clearProps: 'transform,opacity' });
  // The book opens by itself, unless a reader has already taken it in hand.
  if (at === 0) setTimeout(() => { if (at === 0 && !turn && !hand) step(1); }, 2100);
}
let size = `${innerWidth}x${innerHeight}`, wait = 0;
addEventListener('resize', () => {
  clearTimeout(wait);
  wait = window.setTimeout(() => {
    // A phone's address bar sliding away is not a new screen.
    const [w, h] = size.split('x').map(Number);
    if (innerWidth === w && Math.abs(innerHeight - h) < 110 && matchMedia('(pointer: coarse)').matches) return;
    size = `${innerWidth}x${innerHeight}`;
    const id = sectionAt(at), into = at - spreadOf(starts[id]);
    motion?.kill(); motion = null; turn = null; hand = null; queued = null;
    build(); show(at === 0 ? 0 : Math.max(0, Math.min(last(), spreadOf(starts[id]) + (single ? 0 : Math.max(0, into)))));
  }, 220);
});
addEventListener('hashchange', () => open(location.hash.slice(1)));
