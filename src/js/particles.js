// Optional drifting depth field behind the page. Decorative: aria-hidden canvas, pointer-events none,
// started after first paint, paused when the tab is hidden, capped DPR, area-scaled count,
// a single static frame under reduced motion or the pause switch.
import { docRoot, hasDOM, media, onMediaChange } from './env.js';
import { motionAllowed, onMotionChange, REDUCED_QUERY } from './motion.js';

export const MIN_Z = 0.12;
export const MAX_PARTICLES = 160;
export const MIN_PARTICLES = 24;
/** One particle per this many square CSS pixels. */
export const AREA_PER_PARTICLE = 9000;
/** Depth units per second. A full trip takes about 100 seconds. */
export const DRIFT_SPEED = 0.009;
export const MAX_DPR = 2;
export const FRAME_MS = 1000 / 30;
export const START_DELAY_MS = 400;
/** Largest pointer parallax shift, in CSS pixels, for the nearest particles. */
export const PARALLAX_PX = 28;
/** Scroll parallax: the nearest particles move this fraction of the scroll distance, eased toward it. */
export const SCROLL_PARALLAX = 0.05;
export const SCROLL_EASE = 0.14;
/** While the page scrolls, draw at the display rate so the field stays in step with the content. */
export const SCROLL_FRAME_MS = 1000 / 60;
export const SCROLL_ACTIVE_MS = 320;

/** True when only the height changed by an amount typical of a mobile address bar showing or hiding. */
export function isToolbarResize(prev, next) {
  return prev.width === next.width && Math.abs(prev.height - next.height) <= Math.max(140, prev.height * 0.2);
}

/** Vertical offset for a particle at depth z (0..1, 1 is far) for a smoothed scroll position. */
export function scrollShift(smoothScrollY, z) {
  return smoothScrollY * SCROLL_PARALLAX * (1 - z);
}

/** Palettes per brand and theme. `tones` are rgb triplets; index 0 is the main tone. */
export const PALETTES = {
  halora: {
    dark: { tones: [[250, 250, 250], [255, 140, 66], [255, 77, 0]], maxAlpha: 0.75 },
    light: { tones: [[68, 64, 60], [194, 65, 12]], maxAlpha: 0.5 },
  },
};

/** Parse #rgb, #rrggbb or rgb()/rgba() into [r, g, b]. Returns null when unsupported. */
export function parseRgb(input) {
  const s = String(input || '').trim().toLowerCase();
  let m = s.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/);
  if (m) {
    const h = m[1].length === 3 ? [...m[1]].map((c) => c + c).join('') : m[1];
    return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
  }
  m = s.match(/^rgba?\(([^)]+)\)$/);
  if (m) return m[1].split(/[\s,/]+/).filter(Boolean).slice(0, 3).map(Number);
  return null;
}

/** Build a palette from the current --ha-* tokens, so any brand works without a registered palette. */
export function paletteFromTokens(styleOf, theme) {
  const get = (n) => parseRgb(styleOf(`--ha-${n}`));
  const text = get('muted') || get('text');
  const accent = get(theme === 'dark' ? 'accent-light' : 'accent-fill') || get('accent');
  const tones = [text, accent, get('glow')].filter(Boolean);
  return tones.length ? { tones, maxAlpha: theme === 'dark' ? 0.72 : 0.5 } : null;
}

/** Count scales with viewport area and is clamped. */
export function particleCount(width, height) {
  if (!(width > 0) || !(height > 0)) return 0;
  const raw = Math.round((width * height) / AREA_PER_PARTICLE);
  return Math.min(MAX_PARTICLES, Math.max(MIN_PARTICLES, raw));
}

function pickTone(palette, rand) {
  const r = rand();
  if (palette.tones.length === 1 || r < 0.86) return 0;
  return 1 + Math.floor(rand() * (palette.tones.length - 1));
}

export function createParticle(palette, rand = Math.random, z = MIN_Z + rand() * (1 - MIN_Z)) {
  return { x: rand() * 2 - 1, y: rand() * 2 - 1, z, size: 0.8 + rand() * 1.1, tone: pickTone(palette, rand), alpha: 0.45 + rand() * 0.55 };
}

export function createField(count, palette, rand = Math.random) {
  return Array.from({ length: count }, () => createParticle(palette, rand));
}

/** Grow or shrink to the target count, keeping existing particles. */
export function resizeField(field, count, palette, rand = Math.random) {
  if (field.length > count) return field.slice(0, count);
  while (field.length < count) field.push(createParticle(palette, rand));
  return field;
}

export function retone(field, palette, rand = Math.random) {
  for (const p of field) p.tone = pickTone(palette, rand);
}

/** Move toward the viewer and recycle particles that get too close. */
export function advance(field, dt, palette, rand = Math.random) {
  for (const p of field) {
    p.z -= DRIFT_SPEED * dt;
    if (p.z <= MIN_Z) {
      p.x = rand() * 2 - 1;
      p.y = rand() * 2 - 1;
      p.z = 1;
      p.tone = pickTone(palette, rand);
    }
  }
}

/** Fade in when far, out when close, so recycling is never visible. */
export function depthFade(z) {
  const farIn = Math.min(1, (1 - z) / 0.1);
  const nearOut = Math.min(1, (z - MIN_Z) / 0.18);
  return Math.max(0, Math.min(farIn, nearOut));
}

function pickPalette(palettes) {
  const root = docRoot();
  const theme = root && root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  const brandId = (root && root.getAttribute('data-brand')) || 'halora';
  const known = palettes[brandId] || (brandId === 'halora' ? palettes.halora || PALETTES.halora : null);
  if (known) return known[theme] || known.light;
  const fromTokens = typeof getComputedStyle === 'function' && root ? paletteFromTokens((n) => getComputedStyle(root).getPropertyValue(n), theme) : null;
  const fallback = palettes.halora || PALETTES.halora;
  return fromTokens || fallback[theme] || fallback.light;
}

/**
 * Start the field on a canvas element. Options: canvas (element or selector), palettes (same shape as PALETTES).
 * With parallax: true the field leans toward the pointer (fine pointers only, never under reduced motion).
 * Returns a destroy function. It follows data-theme and data-brand on <html> automatically.
 */
export function startParticles({ canvas = '.ha-particles', palettes = PALETTES, parallax = false } = {}) {
  if (!hasDOM()) return () => {};
  const el = typeof canvas === 'string' ? document.querySelector(canvas) : canvas;
  const ctx = el && el.getContext ? el.getContext('2d') : null;
  if (!el || !ctx) return () => {};
  el.setAttribute('aria-hidden', 'true');

  let width = 0;
  let height = 0;
  let dpr = 1;
  let field = [];
  let raf = 0;
  let last = 0;
  let disposed = false;
  let scrollY = 0;
  let smoothScroll = 0;
  let lastScrollAt = -Infinity;
  let px = 0; // pointer offset, -1..1
  let py = 0;
  let tx = 0;
  let ty = 0;
  let palette = pickPalette(palettes);
  let started = false;

  const draw = () => {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);
    const cx = width / 2;
    const cy = height / 2;
    for (const p of field) {
      const fade = depthFade(p.z);
      if (fade <= 0) continue;
      const near = 1 / p.z;
      const x = cx + p.x * (width / 2) * near - px * PARALLAX_PX * (1 - p.z);
      let y = cy + p.y * (height / 2) * near - scrollShift(smoothScroll, p.z) - py * PARALLAX_PX * (1 - p.z);
      if (x < -4 || x > width + 4) continue;
      y = ((((y + 8) % (height + 16)) + height + 16) % (height + 16)) - 8;
      // quieter behind the central text column
      const dx = (x - width / 2) / (width * 0.38);
      const dy = (y - height * 0.42) / (height * 0.55);
      const calm = Math.min(1, 0.2 + 0.8 * (dx * dx + dy * dy));
      const r = Math.min(2.6, p.size * (0.75 + near * 0.3));
      const [cr, cg, cb] = palette.tones[p.tone] || palette.tones[0];
      ctx.fillStyle = `rgba(${cr},${cg},${cb},${(palette.maxAlpha * p.alpha * fade * calm).toFixed(3)})`;
      if (r < 0.9) ctx.fillRect(x - r, y - r, r * 2, r * 2);
      else {
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  };

  const frame = (t) => {
    raf = requestAnimationFrame(frame);
    const scrolling = t - lastScrollAt < SCROLL_ACTIVE_MS || Math.abs(scrollY - smoothScroll) > 0.5;
    if (t - last < (scrolling ? SCROLL_FRAME_MS : FRAME_MS) - 1) return;
    const dt = last ? Math.min((t - last) / 1000, 0.1) : 0;
    last = t;
    advance(field, dt, palette);
    px += (tx - px) * 0.08;
    py += (ty - py) * 0.08;
    smoothScroll += (scrollY - smoothScroll) * SCROLL_EASE;
    draw();
  };
  const stop = () => {
    cancelAnimationFrame(raf);
    raf = 0;
    last = 0;
  };
  const play = () => {
    if (disposed || raf || document.hidden || !motionAllowed()) return;
    raf = requestAnimationFrame(frame);
  };

  // The canvas is sized to the large viewport (100lvh in CSS), so a mobile address bar showing or hiding
  // never stretches the bitmap; read its real box instead of innerHeight, which changes with the bar.
  const box = () => ({ width: el.clientWidth || window.innerWidth, height: el.clientHeight || window.innerHeight });
  const measure = () => {
    ({ width, height } = box());
    dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
    el.width = Math.round(width * dpr);
    el.height = Math.round(height * dpr);
    field = resizeField(field, particleCount(width, height), palette);
    draw();
  };

  let resizeTimer = 0;
  const onResize = () => {
    if (isToolbarResize({ width, height }, box())) return;
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(measure, 150);
  };
  const onPointer = (e) => {
    if (!motionAllowed()) return;
    tx = (e.clientX / (width || 1)) * 2 - 1;
    ty = (e.clientY / (height || 1)) * 2 - 1;
  };
  const onVisibility = () => (document.hidden ? stop() : play());
  const onScroll = () => {
    scrollY = window.scrollY;
    lastScrollAt = performance.now();
    // Under reduced motion the field is a still frame and does not follow the scroll at all.
    if (!motionAllowed()) smoothScroll = 0;
  };
  const onMotion = (allowed) => {
    if (allowed) play();
    else {
      stop();
      draw();
    }
  };
  const repalette = () => {
    palette = pickPalette(palettes);
    retone(field, palette);
    if (!raf) draw();
  };

  const themeObserver = typeof MutationObserver === 'function' ? new MutationObserver(repalette) : null;
  const offMotion = { current: () => {} };
  const offMedia = { current: () => {} };

  const begin = () => {
    if (disposed) return;
    started = true;
    measure();
    addEventListener('resize', onResize, { passive: true });
    addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    if (parallax && media('(pointer: fine)').matches) addEventListener('pointermove', onPointer, { passive: true });
    if (themeObserver) themeObserver.observe(docRoot(), { attributes: true, attributeFilter: ['data-theme', 'data-brand'] });
    offMotion.current = onMotionChange(onMotion);
    offMedia.current = onMediaChange(media(REDUCED_QUERY), () => onMotion(motionAllowed()));
    play();
  };

  // Start after first paint so the field never competes with LCP.
  let timeoutId = 0;
  let idleId = 0;
  const schedule = () => {
    timeoutId = setTimeout(() => {
      if (typeof requestIdleCallback === 'function') idleId = requestIdleCallback(begin, { timeout: 1500 });
      else begin();
    }, START_DELAY_MS);
  };
  if (document.readyState === 'complete') schedule();
  else addEventListener('load', schedule, { once: true });

  return () => {
    disposed = true;
    stop();
    clearTimeout(timeoutId);
    clearTimeout(resizeTimer);
    if (idleId && typeof cancelIdleCallback === 'function') cancelIdleCallback(idleId);
    removeEventListener('load', schedule);
    if (started) {
      removeEventListener('resize', onResize);
      removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibility);
      removeEventListener('pointermove', onPointer);
      if (themeObserver) themeObserver.disconnect();
      offMotion.current();
      offMedia.current();
    }
  };
}

export { startParticles as init };
