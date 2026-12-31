import gsap from 'gsap';

const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const lenis = () => (window as any).lenis;

/* The road. It scrolls sideways on its own, apart from the page: by dragging, swiping, the bar of months, the arrows or the keyboard. */
const road = document.querySelector<HTMLElement>('.road')!, track = road.querySelector<HTMLElement>('.track')!, list = road.querySelector<HTMLElement>('.stages')!;
const stages = [...list.querySelectorAll<HTMLElement>('.stage')], stops = [...list.querySelectorAll<HTMLElement>('.stop')];
const eras = stages.map((s) => s.querySelector<HTMLElement>('.era')!);
const jumps = [...road.querySelectorAll<HTMLButtonElement>('.months button')], thumb = road.querySelector<HTMLElement>('.thumb')!;
const steps = [...road.querySelectorAll<HTMLButtonElement>('.steps button')];
const targets = jumps.map((b) => stops.findIndex((s) => s.dataset.id === b.dataset.to));
const walker = list.querySelector<HTMLElement>('.walker')!, legs = [...walker.querySelectorAll<SVGGElement>('.leg')], walked = list.querySelector<HTMLElement>('.walked')!, lit = walked.querySelector<SVGElement>('svg')!;
const SLOPE = 76; // the road is flat under a project and rolls to the next height just before the next one
let marks: { x: number; y: number }[] = [], length = 0, travel = 0, places: { x: number; end: number; era: number }[] = [];
let facing = 1, before = 0;

const clamp = (v: number, low: number, high: number) => Math.min(high, Math.max(low, v));
const go = (x: number, duration = 0, ease = 'power2.inOut') => gsap.to(track, { scrollLeft: clamp(x, 0, travel), duration: calm ? 0 : duration, ease, overwrite: true });
const heightAt = (x: number) => {
  const i = marks.findLastIndex((m) => m.x <= x), a = marks[Math.max(0, i)], b = marks[i + 1];
  if (!b || x <= b.x - SLOPE) return a.y;
  // The same curve as the drawn one: find where on it x lies.
  const u = (x - b.x + SLOPE) / SLOPE;
  let low = 0, high = 1;
  for (let k = 0; k < 14; k++) { const t = (low + high) / 2; if (1.5 * t * (1 - t) + t ** 3 < u) low = t; else high = t; }
  return a.y + (b.y - a.y) * (3 * low * low - 2 * low ** 3);
};
// He sets out from the neural network, just before the newest project, and walks back to the rice field.
const first = () => marks[1].x - 46, final = () => marks[marks.length - 1].x + 4;
const walk = () => {
  const x = clamp(track.scrollLeft, 0, travel), done = travel ? x / travel : 0;
  track.scrollTop = 0;
  const at = first() + (final() - first()) * done, y = heightAt(at);
  if (Math.abs(at - before) > 0.5) { facing = at < before ? -1 : 1; before = at; }
  const swing = calm || done === 0 || done === 1 ? 0 : Math.sin(at / 13) * 24, slope = heightAt(at + 6) - heightAt(at - 6);
  walker.style.transform = `translate(${at}px,${y - Math.abs(swing) / 14}px) rotate(${slope * 0.7}deg) scaleX(${facing})`;
  legs.forEach((leg, i) => (leg.style.rotate = `${i ? -swing : swing}deg`));
  // The walked part shows through a window that slides along with him.
  walked.style.transform = `translateX(${at - length}px)`; lit.style.transform = `translateX(${length - at}px)`;
  const here = marks.findLastIndex((m) => m.x <= at + 30);
  stops.forEach((s, i) => s.classList.toggle('lit', i <= here));
  // A stage's name stays in view for as long as its projects do.
  places.forEach((p, i) => (eras[i].style.translate = `${clamp(x - p.x, 0, p.end - p.x - p.era)}px 0`));
  // The mark on the bar of months slides along with him.
  const now = Math.max(0, targets.findLastIndex((t) => marks[t].x <= at + 30)), next = Math.min(now + 1, jumps.length - 1);
  const a = marks[targets[now]].x - 30, b = marks[targets[next]].x - 30, part = next > now ? clamp((at - a) / (b - a), 0, 1) : 0;
  const centre = (el: HTMLElement) => el.offsetLeft + el.offsetWidth / 2;
  thumb.style.transform = `translateX(${centre(jumps[now]) + (centre(jumps[next]) - centre(jumps[now])) * part}px)`;
  jumps.forEach((b, i) => b.setAttribute('aria-current', String(i === now)));
  steps[0].disabled = x < 2; steps[1].disabled = x > travel - 2;
};
const measure = () => {
  const ground = stops[0].querySelector('.doodle')!.getBoundingClientRect().height;
  marks = stops.map((s) => ({ x: s.offsetLeft, y: s.offsetTop + ground }));
  places = stages.map((s, i) => ({ x: s.offsetLeft, end: s.offsetLeft + s.offsetWidth, era: eras[i].offsetWidth }));
  length = list.clientWidth;
  let d = `M0 ${marks[0].y}`;
  marks.slice(1).forEach((m, i) => { d += `H${m.x - SLOPE}C${m.x - SLOPE / 2} ${marks[i].y} ${m.x - SLOPE / 2} ${m.y} ${m.x} ${m.y}`; });
  list.querySelectorAll('.path path').forEach((p) => p.setAttribute('d', `${d}H${length}`));
  list.querySelector('#dusk')!.setAttribute('x2', String(length));
  travel = Math.max(0, track.scrollWidth - track.clientWidth);
  walk();
};
measure(); new ResizeObserver(measure).observe(list); addEventListener('resize', measure); addEventListener('load', measure); document.fonts.ready.then(measure);
track.addEventListener('scroll', walk, { passive: true });
// How far to scroll for him to stand at a project.
const place = (i: number) => clamp(((marks[i].x + 20 - first()) / (final() - first())) * travel, 0, travel);
jumps.forEach((b, i) => (b.onclick = () => go(place(targets[i]), 1.4)));
steps[0].onclick = () => go(place(Math.max(0, stops.findLastIndex((_, i) => place(i) < track.scrollLeft - 8))), 0.9);
steps[1].onclick = () => { const i = stops.findIndex((_, i) => place(i) > track.scrollLeft + 8); go(i < 0 ? travel : place(i), 0.9); };
// Reaching a project with the keyboard brings it into view.
list.addEventListener('focusin', (e) => {
  const box = (e.target as Element).getBoundingClientRect();
  if (box.left < 0 || box.right > innerWidth) go(track.scrollLeft + box.left - innerWidth * 0.3, 0.8);
});

// With the mouse it is taken by hand; a finger or a trackpad scrolls it as usual.
let from: { x: number; at: number } | null = null, dragged = false, speed = 0, last = { x: 0, t: 0 };
const halt = () => gsap.killTweensOf(track);
track.addEventListener('touchstart', halt, { passive: true });
// Sideways wheel movement belongs to the road; up and down stays with the page.
track.addEventListener('wheel', (e) => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) { halt(); e.stopPropagation(); } }, { passive: true });
track.addEventListener('pointerdown', (e) => {
  dragged = false;
  if (e.button || e.pointerType !== 'mouse') return;
  halt(); from = { x: e.clientX, at: track.scrollLeft }; speed = 0; last = { x: e.clientX, t: e.timeStamp };
});
addEventListener('pointermove', (e) => {
  if (!from || (!dragged && Math.abs(e.clientX - from.x) < 6)) return;
  if (!dragged) { dragged = true; from.x = e.clientX; track.classList.add('dragging'); }
  track.scrollLeft = from.at - (e.clientX - from.x);
  const dt = e.timeStamp - last.t;
  if (dt > 0) { speed = speed * 0.6 + ((e.clientX - last.x) / dt) * 0.4; last = { x: e.clientX, t: e.timeStamp }; }
});
const release = (e: PointerEvent) => {
  if (!from) return;
  from = null; track.classList.remove('dragging');
  if (dragged && e.type === 'pointerup' && e.timeStamp - last.t < 80 && Math.abs(speed) > 0.1) go(track.scrollLeft - speed * 340, 1.1, 'power3.out');
};
addEventListener('pointerup', release); addEventListener('pointercancel', release);
track.addEventListener('dragstart', (e) => e.preventDefault());
// Letting go over a project after a drag does not open it.
track.addEventListener('click', (e) => { if (dragged) { e.preventDefault(); e.stopPropagation(); dragged = false; } }, true);

/* A project opens in full over the page. Its address is #id, so it can be linked to and the back button closes it. */
const fulls = [...document.querySelectorAll<HTMLDialogElement>('.full')];
let point: { x: number; y: number } | null = null, pushed = false;
const route = () => {
  const id = `full-${location.hash.slice(1)}`;
  for (const full of fulls) if (full.open && full.id !== id) full.close();
  const full = fulls.find((f) => f.id === id);
  if (full && !full.open) {
    // It grows out of the project that was clicked.
    const { x, y } = point ?? { x: innerWidth / 2, y: innerHeight / 2 };
    full.showModal();
    full.style.transformOrigin = `${x - (innerWidth - full.offsetWidth) / 2}px ${y - (innerHeight - full.offsetHeight) / 2}px`;
    full.querySelector('.scroll')!.scrollTop = 0;
    lenis()?.stop();
  }
  point = null;
};
document.querySelectorAll<HTMLAnchorElement>('[data-full]').forEach((a) => a.addEventListener('click', (e) => {
  if (e.ctrlKey || e.metaKey || e.shiftKey) return;
  const box = a.getBoundingClientRect();
  point = e.detail ? { x: e.clientX, y: e.clientY } : { x: box.left + box.width / 2, y: box.top + box.height / 2 };
  pushed = true;
}));
fulls.forEach((full) => {
  let outside = false;
  full.addEventListener('pointerdown', (e) => { outside = e.target === full; });
  full.addEventListener('click', (e) => { if (outside && e.target === full) full.close(); });
  full.querySelector<HTMLElement>('.shut')!.onclick = () => full.close();
  full.addEventListener('close', () => {
    if (!fulls.some((f) => f.open)) lenis()?.start();
    if (`full-${location.hash.slice(1)}` !== full.id) return;
    if (pushed) history.back(); else history.replaceState(null, '', location.pathname + location.search);
    pushed = false;
  });
});
addEventListener('hashchange', route); route();
