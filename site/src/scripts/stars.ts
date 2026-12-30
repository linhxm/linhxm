// A starfield that is born from the theme switch: going dark, a star bursts and its light settles
// across the page; going light, the stars are slowly drawn back in.
const DURATION = 2800;
const root = document.documentElement;
const canvas = document.getElementById('stars') as HTMLCanvasElement;
const button = document.getElementById('theme') as HTMLButtonElement;
const ctx = canvas.getContext('2d')!;
const still = matchMedia('(prefers-reduced-motion: reduce)');

type Star = { x: number; y: number; r: number; phase: number; speed: number; delay: number; swirl: number; tint: number };
let stars: Star[] = [], w = 0, h = 0;
let change: { start: number; toDark: boolean } | null = null;
const pointer = { x: 0, y: 0 }, shift = { x: 0, y: 0 }, mouse = { x: -999, y: -999 };

// Tiny dots with a faint halo, drawn once per colour and reused: violet, cyan, white.
const sprite = (rgb: string) => {
  const c = document.createElement('canvas');
  c.width = c.height = 32;
  const g = c.getContext('2d')!;
  const fill = g.createRadialGradient(16, 16, 0, 16, 16, 16);
  fill.addColorStop(0, `rgba(${rgb},1)`); fill.addColorStop(0.3, `rgba(${rgb},.95)`);
  fill.addColorStop(0.5, `rgba(${rgb},.18)`); fill.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = fill; g.fillRect(0, 0, 32, 32);
  return c;
};
const night = ['155,135,255', '95,207,255', '240,242,255'].map(sprite);
const day = ['98,76,214', '22,120,200', '74,70,140'].map(sprite);

const resize = () => {
  const ratio = Math.min(devicePixelRatio, 2);
  const reseed = innerWidth !== w;
  w = innerWidth; h = innerHeight;
  canvas.width = w * ratio; canvas.height = h * ratio;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  if (reseed) stars = Array.from({ length: Math.min(150, Math.round((w * h) / 7500)) }, () => ({
    x: Math.random() * w, y: Math.random() * h, r: 0.6 + Math.pow(Math.random(), 2) * 0.9,
    phase: Math.random() * Math.PI * 2, speed: 0.4 + Math.random(), delay: Math.random() * 0.3,
    swirl: 0.25 + Math.random() * 0.6, tint: Math.floor(Math.random() * 3),
  }));
};

const origin = () => {
  const box = button.querySelector('.sun')!.getBoundingClientRect();
  return { x: box.left + box.width / 2, y: box.top + box.height / 2 };
};
const ease = (t: number) => -(Math.cos(Math.PI * Math.min(1, Math.max(0, t))) - 1) / 2;
const glow = (x: number, y: number, radius: number, color: string) => {
  const g = ctx.createRadialGradient(x, y, 0, x, y, radius);
  g.addColorStop(0, color); g.addColorStop(1, 'transparent');
  ctx.fillStyle = g; ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
};
// Four long thin rays, the shape of a bright star.
const rays = (x: number, y: number, length: number, alpha: number, color: string) => {
  ctx.globalAlpha = alpha; ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x, y - length); ctx.quadraticCurveTo(x, y, x + length, y);
  ctx.quadraticCurveTo(x, y, x, y + length); ctx.quadraticCurveTo(x, y, x - length, y);
  ctx.quadraticCurveTo(x, y, x, y - length);
  ctx.fill(); ctx.globalAlpha = 1;
};

const draw = (now: number) => {
  ctx.clearRect(0, 0, w, h);
  const dark = root.dataset.theme === 'dark';
  const time = change ? (now - change.start) / DURATION : 1;
  if (time >= 1) change = null;
  const o = change && origin();
  shift.x += (pointer.x - shift.x) * 0.04; shift.y += (pointer.y - shift.y) * 0.04;

  if (change && o) {
    // The warm front of light, swelling out or drawing back, plus the flare at its source.
    const reach = Math.hypot(Math.max(o.x, w - o.x), Math.max(o.y, h - o.y));
    const p = ease(change.toDark ? time : 1 - time);
    const strength = Math.sin(Math.PI * time);
    glow(o.x, o.y, 60 + p * reach * 0.8, `rgba(124,107,255,${0.22 * strength})`);
    // Two hair-thin streaks of light: a round glow squashed flat, across and down.
    for (const [sx, sy] of [[1, 0.012], [0.012, 1]]) {
      ctx.save(); ctx.translate(o.x, o.y); ctx.scale(sx, sy);
      glow(0, 0, 60 + 260 * strength, `rgba(196,205,255,${0.8 * strength})`);
      ctx.restore();
    }
  }

  for (const s of stars) {
    const twinkle = still.matches ? 0.8 : 0.6 + 0.4 * Math.sin((now / 1000) * s.speed + s.phase);
    const depth = s.r / 1.5;
    let x = s.x + shift.x * depth * 18, y = s.y + shift.y * depth * 18 + (still.matches ? 0 : Math.sin(now / 6000 + s.phase) * 6);
    let alpha = twinkle, image = (dark ? night : day)[s.tint], travelling = false;
    let settled = 1;
    if (change && o) {
      // `p` is 0 at the switch and 1 at the star's resting place.
      const local = (time - s.delay) / 0.7;
      const p = ease(change.toDark ? local : 1 - local);
      const dx = x - o.x, dy = y - o.y;
      const angle = Math.atan2(dy, dx) + (1 - p) * s.swirl, radius = Math.hypot(dx, dy) * p;
      const tx = o.x + Math.cos(angle) * radius, ty = o.y + Math.sin(angle) * radius;
      travelling = p > 0.02 && p < 0.98;
      if (travelling) {
        const back = Math.min(radius, 34 * Math.sin(Math.PI * p));
        ctx.strokeStyle = change.toDark ? 'rgba(176,190,255,.45)' : 'rgba(96,90,224,.45)';
        ctx.lineWidth = s.r;
        ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(tx - Math.cos(angle) * back, ty - Math.sin(angle) * back); ctx.stroke();
      }
      alpha *= Math.min(1, p * 4);
      settled = p;
      image = (change.toDark ? night : day)[s.tint];
      x = tx; y = ty;
    }
    // Dots behind the text stay faint, so they are not mistaken for accents or full stops.
    if (w < 860 || Math.abs(x - w / 2) < Math.min(w * 0.47, 780)) alpha *= 1 - 0.5 * settled;
    // Dots close to the pointer swell and brighten.
    const near = Math.max(0, 1 - Math.hypot(x - mouse.x, y - mouse.y) / 150);
    alpha += (1 - alpha) * near;
    const size = s.r * 5 * (1 + near * 1.4);
    ctx.globalAlpha = alpha * (dark || change ? 1 : 0.6);
    ctx.drawImage(image, x - size / 2, y - size / 2, size, size);
    ctx.globalAlpha = 1;
  }
};
const loop = (now: number) => { draw(now); requestAnimationFrame(loop); };

const reflect = () => button.setAttribute('aria-checked', String(root.dataset.theme === 'dark'));
button.onclick = () => {
  if (root.classList.contains('theming')) return;
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  const apply = () => {
    root.dataset.theme = next;
    try { localStorage.setItem('linhxm-theme', next); } catch {}
    reflect();
  };
  if (still.matches) { apply(); draw(performance.now()); return; }
  const begin = () => { change = { start: performance.now(), toDark: next === 'dark' }; };
  if (!document.startViewTransition) { begin(); apply(); return; }
  const at = origin();
  root.style.setProperty('--x', `${at.x}px`);
  root.style.setProperty('--y', `${at.y}px`);
  root.style.setProperty('--reach', `${Math.hypot(Math.max(at.x, innerWidth - at.x), Math.max(at.y, innerHeight - at.y))}px`);
  root.classList.add('theming', next === 'dark' ? 'to-dark' : 'to-light');
  const transition = document.startViewTransition(() => { begin(); apply(); draw(performance.now()); });
  transition.finished.finally(() => root.classList.remove('theming', 'to-dark', 'to-light'));
};

resize(); reflect();
addEventListener('resize', () => { resize(); if (still.matches) draw(0); });
addEventListener('pointermove', (e) => { pointer.x = e.clientX / w - 0.5; pointer.y = e.clientY / h - 0.5; mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
if (still.matches) draw(0); else requestAnimationFrame(loop);
