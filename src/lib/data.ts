// Reads the YAML files in src/data and renders Markdown + $math$.
import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'yaml';
import { Marked } from 'marked';
import markedKatex from 'marked-katex-extension';

const DATA_DIR = path.resolve('src/data');

export function loadData<T = any>(name: string): T {
  const file = path.join(DATA_DIR, `${name}.yaml`);
  if (!fs.existsSync(file)) return [] as T;
  let parsed;
  try {
    parsed = parse(fs.readFileSync(file, 'utf8'));
  } catch (e: any) {
    throw new Error(`\n\n✖ Problem in src/data/${name}.yaml\n${e.message}\nTip: if a line contains ": " or starts with a symbol, wrap the text in quotes.\n`);
  }
  return (parsed ?? []) as T;
}

const marked = new Marked({ gfm: true });
marked.use(markedKatex({ throwOnError: false, nonStandard: true }));

/** Full Markdown → HTML (paragraphs, lists…) */
export const md = (s?: string) => (s ? (marked.parse(String(s)) as string) : '');
/** One-line Markdown → HTML (no <p>) */
export const mdInline = (s?: string) => (s ? (marked.parseInline(String(s)) as string) : '');

/** Prefix internal links with the site base path. External links pass through. */
export function url(href?: string) {
  if (!href) return '';
  if (/^(https?:|mailto:|#)/.test(href)) return href;
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return base + (href.startsWith('/') ? href : '/' + href);
}

export const isExternal = (href?: string) => !!href && /^https?:/.test(href);

/** Dates in YAML may be 2026-11-03, "2026-11", or 2026. */
export function toDate(d: any): Date {
  if (d instanceof Date) return d;
  const s = String(d ?? '');
  if (/^\d{4}$/.test(s)) return new Date(`${s}-01-01`);
  if (/^\d{4}-\d{2}$/.test(s)) return new Date(`${s}-01`);
  return new Date(s);
}
export const byDateDesc = (key = 'date') => (a: any, b: any) => +toDate(b[key]) - +toDate(a[key]);

export function fmtDate(d: any, style: 'month' | 'day' | 'iso' = 'month') {
  const s = String(d instanceof Date ? d.toISOString().slice(0, 10) : d);
  if (/^\d{4}$/.test(s)) return s;
  const dt = toDate(d);
  if (style === 'iso') return s.slice(0, 7);
  const opts: Intl.DateTimeFormatOptions =
    style === 'day' && s.length > 7
      ? { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' }
      : { year: 'numeric', month: 'short', timeZone: 'UTC' };
  return dt.toLocaleDateString('en-US', opts);
}

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

/** Strip Markdown/LaTeX-ish noise for short plain-text previews */
export const plain = (s?: string, n = 140) => {
  const t = String(s ?? '').replace(/\s+/g, ' ').trim();
  if (t.length <= n) return t;
  let cut = t.slice(0, n).replace(/\s\S*$/, '');
  if ((cut.match(/\$/g) ?? []).length % 2) cut = cut.slice(0, cut.lastIndexOf('$')).trimEnd();
  return cut + '…';
};
