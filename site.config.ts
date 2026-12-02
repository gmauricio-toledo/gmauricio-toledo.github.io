// ─────────────────────────────────────────────────────────────
//  SITE SETTINGS — the one file to edit for "who I am" + look.
//  Content lists (papers, news, courses…) live in src/data/*.yaml
// ─────────────────────────────────────────────────────────────

export const site = {
  // ── Identity ──────────────────────────────────────────────
  name: 'Your Name',
  shortName: 'your.name', // shown in the top-left of the menu
  title: 'Professor of Mathematics',
  affiliation: 'Department of Mathematics · Your University',
  location: 'City, Country',
  photo: '/photo.svg', // put your photo in /public and change this, e.g. '/photo.jpg'

  // How your name appears in author lists (it gets highlighted on Publications)
  authorNames: ['Y. Name', 'Your Name'],

  // One or two sentences under your name on the home page (Markdown + $math$ allowed)
  bio: `I work in **complex analysis** and the geometry of **Kleinian groups**:
discrete subgroups of $\\mathrm{PSL}(2,\\mathbb{C})$, their limit sets, and the
pictures that make theorems visible.`,

  // ── Links (delete any line you don't use) ─────────────────
  links: [
    { label: 'Email', icon: 'mail', url: 'mailto:you@university.edu' },
    { label: 'Scholar', icon: 'graduation-cap', url: 'https://scholar.google.com/' },
    { label: 'arXiv', icon: 'file-text', url: 'https://arxiv.org/a/' },
    { label: 'ORCID', icon: 'badge-check', url: 'https://orcid.org/' },
    { label: 'GitHub', icon: 'code', url: 'https://github.com/' },
  ],

  // ── Look ──────────────────────────────────────────────────
  // Color theme. Built in: 'nocturne' · 'ember' · 'aurora' · 'graphite'
  // Make your own in src/styles/themes.css (see GUIDE.md).
  theme: 'nocturne',
  // Mode on first visit: 'dark' · 'light' · 'system'. Visitors can switch with the ☀/☾ button.
  defaultMode: 'dark',

  // The three "latest" cards on the home page. Options:
  // 'research' · 'gallery' · 'teaching' · 'publications' · 'talks' · 'notes'
  homeCards: ['research', 'gallery', 'teaching'],
  // How many news items to show on the home page
  homeNewsCount: 5,

  // ── Menu ──────────────────────────────────────────────────
  nav: [
    { label: 'Research', href: '/research/' },
    { label: 'Publications', href: '/publications/' },
    { label: 'Teaching', href: '/teaching/' },
    { label: 'Gallery', href: '/gallery/' },
    { label: 'CV', href: '/cv/' },
    { label: 'Off the clock', href: '/off-the-clock/' },
  ],

  footer: 'Built from scratch with Astro.',
};
