import { defineConfig } from 'astro/config'
import mdx from '@astrojs/mdx'
import sitemap from '@astrojs/sitemap'
import tailwindcss from '@tailwindcss/vite'
import { unified } from '@astrojs/markdown-remark'
import rehypeSlug from 'rehype-slug'
import rehypeAutolinkHeadings from 'rehype-autolink-headings'
import { remarkReadingTime } from './src/utils/readTime.ts'
import { siteConfig } from './src/data/site.config'

const base = process.env.ASTRO_BASE || '/'

// https://astro.build/config
export default defineConfig({
	site: siteConfig.site,
	base,
	redirects: {
		// Astro doesn't prefix the base to redirect targets
		'/post/projectbluelock24': `${base.replace(/\/$/, '')}/post/projectbluelock26/`
	},
	// Sprachen (/ = Deutsch, /en/ = Englisch) laufen über die [...lang]-Routen,
	// siehe src/utils/lang.ts. Astros eigenes i18n-Routing wird bewusst nicht genutzt.
	markdown: {
		processor: unified({
			remarkPlugins: [remarkReadingTime],
			rehypePlugins: [
				rehypeSlug,
				[
					rehypeAutolinkHeadings,
					{
						behavior: 'prepend',
						properties: { class: 'heading-anchor', ariaHidden: 'true', tabIndex: -1 },
						content: { type: 'text', value: '#' }
					}
				]
			]
		}),
		shikiConfig: {
			theme: 'material-theme-palenight',
			wrap: true
		}
	},
	integrations: [
		...(process.env.ASTRO_BASE ? [] : [sitemap()]),
		mdx({
			syntaxHighlight: 'shiki',
			shikiConfig: {
				themes: {
					light: 'vitesse-light',
					dark: 'material-theme-palenight'
				},
				wrap: true
			}
		})
	],
	vite: {
		plugins: [tailwindcss()]
	}
})
