// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitHub Pages user site: served from the domain root, so no `base` is needed.
export default defineConfig({
	site: 'https://doreydan.github.io',
	trailingSlash: 'ignore',
	integrations: [sitemap()],
});
