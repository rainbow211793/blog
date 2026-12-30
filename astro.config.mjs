// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import wrapEmoji from './src/plugins/satteri-wrap-emoji.js';

// https://astro.build/config
export default defineConfig({
	site: 'https://rainbowtz.quest/',
	integrations: [mdx(), sitemap()],
	markdown: {
		processor: satteri({ hastPlugins: [wrapEmoji] }),
		shikiConfig: {
			theme: 'css-variables',
			langs: [],
			wrap: true,
		},
	},
});
