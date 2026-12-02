// Draws a domain-coloring picture of a complex function on a <canvas>.
// Hue = argument of f(z); brightness bands = log₂|f(z)| (contours of modulus).
// Colors adapt to the current theme via CSS variables --banner-sat/lo/hi.
import type { Fn } from './functions';

function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) => {
    const k = (n + h * 12) % 12;
    return l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1));
  };
  return [f(0) * 255, f(8) * 255, f(4) * 255];
}

function cssNum(name: string, fallback: number) {
  const v = parseFloat(getComputedStyle(document.documentElement).getPropertyValue(name));
  return Number.isFinite(v) ? v : fallback;
}

export function draw(canvas: HTMLCanvasElement, fn: Fn) {
  const rect = canvas.getBoundingClientRect();
  const scale = Math.min(window.devicePixelRatio || 1, 1.5);
  const W = Math.max(1, Math.round(rect.width * scale));
  const H = Math.max(1, Math.round(rect.height * scale));
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const sat = cssNum('--banner-sat', 0.7);
  const lo = cssNum('--banner-lo', 0.16);
  const hi = cssNum('--banner-hi', 0.5);

  // On narrow (phone) screens zoom in a bit so the picture isn't tiny.
  const { cx, cy } = fn.view;
  const w = W / scale < 640 ? fn.view.w * 0.65 : fn.view.w;
  const px = w / W;
  const x0 = cx - w / 2;
  const y0 = cy + (H * px) / 2;

  const img = ctx.createImageData(W, H);
  const d = img.data;
  const TAU = Math.PI * 2;
  for (let j = 0; j < H; j++) {
    const y = y0 - j * px;
    for (let i = 0; i < W; i++) {
      const x = x0 + i * px;
      const [u, v] = fn.f([x, y]);
      let r = 0,
        g = 0,
        b = 0;
      const m = Math.hypot(u, v);
      if (Number.isFinite(m) && m > 0) {
        const hue = (Math.atan2(v, u) / TAU + 1) % 1;
        const lm = Math.log2(m);
        const frac = lm - Math.floor(lm);
        // phase contour lines every 30°
        const ph = hue * 12;
        const edge = Math.abs(ph - Math.round(ph));
        const line = edge < 0.035 ? 0.75 : 1;
        const l = (lo + (hi - lo) * (0.35 + 0.65 * frac)) * line;
        [r, g, b] = hslToRgb(hue, sat, l);
      } else {
        const l = lo * 255;
        r = g = b = l;
      }
      const k = (j * W + i) * 4;
      d[k] = r;
      d[k + 1] = g;
      d[k + 2] = b;
      d[k + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
}
