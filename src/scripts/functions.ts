// The collection of complex functions used by the banners.
// To add one: copy an entry, give it a new id, write f (in JS) and tex (in LaTeX).
// `view` is the visible window: center (cx, cy) and width w of the real axis.

export type C = [number, number];

// ── tiny complex arithmetic ───────────────────────────────────
export const add = (a: C, b: C): C => [a[0] + b[0], a[1] + b[1]];
export const sub = (a: C, b: C): C => [a[0] - b[0], a[1] - b[1]];
export const mul = (a: C, b: C): C => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
export const div = (a: C, b: C): C => {
  const d = b[0] * b[0] + b[1] * b[1];
  return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d];
};
export const pow = (a: C, n: number): C => {
  let r: C = [1, 0];
  for (let i = 0; i < n; i++) r = mul(r, a);
  return r;
};
export const exp = (a: C): C => {
  const e = Math.exp(a[0]);
  return [e * Math.cos(a[1]), e * Math.sin(a[1])];
};
export const sin = (a: C): C => [Math.sin(a[0]) * Math.cosh(a[1]), Math.cos(a[0]) * Math.sinh(a[1])];
export const cos = (a: C): C => [Math.cos(a[0]) * Math.cosh(a[1]), -Math.sin(a[0]) * Math.sinh(a[1])];
export const conj = (a: C): C => [a[0], -a[1]];
const ONE: C = [1, 0];

const blaschkeZeros: C[] = [
  [0.55, 0.3],
  [-0.4, 0.5],
  [-0.2, -0.65],
  [0.7, -0.45],
  [0, 0],
];

export interface Fn {
  id: string;
  tex: string;
  name: string;
  f: (z: C) => C;
  view: { cx: number; cy: number; w: number };
}

export const functions: Fn[] = [
  {
    id: 'rational',
    name: 'A rational function',
    tex: 'f(z)=\\dfrac{(z^2-1)(z-2-i)^2}{z^2+2+2i}',
    f: (z) => div(mul(sub(mul(z, z), ONE), pow(sub(z, [2, 1]), 2)), add(mul(z, z), [2, 2])),
    view: { cx: 0.3, cy: 0, w: 7 },
  },
  {
    id: 'roots',
    name: 'Fifth roots, twice',
    tex: 'f(z)=\\dfrac{z^5-1}{z^5+1}',
    f: (z) => {
      const z5 = pow(z, 5);
      return div(sub(z5, ONE), add(z5, ONE));
    },
    view: { cx: 0, cy: 0, w: 4.4 },
  },
  {
    id: 'essential',
    name: 'An essential singularity',
    tex: 'f(z)=e^{1/z}',
    f: (z) => exp(div(ONE, z)),
    view: { cx: 0, cy: 0, w: 2.6 },
  },
  {
    id: 'blaschke',
    name: 'A Blaschke product',
    tex: 'B(z)=\\prod_{k=1}^{5}\\dfrac{z-a_k}{1-\\overline{a_k}\\,z}',
    f: (z) => {
      let r: C = [1, 0];
      for (const a of blaschkeZeros) r = mul(r, div(sub(z, a), sub(ONE, mul(conj(a), z))));
      return r;
    },
    view: { cx: 0, cy: 0, w: 5.5 },
  },
  {
    id: 'tangent',
    name: 'Zeros and poles of the tangent',
    tex: 'f(z)=\\tan z',
    f: (z) => div(sin(z), cos(z)),
    view: { cx: 0, cy: 0, w: 13 },
  },
  {
    id: 'sine-mix',
    name: 'Sine meets a pole',
    tex: 'f(z)=\\sin(z^2)+\\dfrac{1}{z-1}',
    f: (z) => add(sin(mul(z, z)), div(ONE, sub(z, ONE))),
    view: { cx: 0, cy: 0, w: 6.5 },
  },
];
