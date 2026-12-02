// @ts-check
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// If your site lives at https://USERNAME.github.io leave `base` as '/'.
export default defineConfig({
  site: 'https://USERNAME.github.io',
  base: '/',
  markdown: {
    // Markdown with $math$ support (rendered with KaTeX)
    processor: unified({ remarkPlugins: [remarkMath], rehypePlugins: [rehypeKatex] }),
  },
});
