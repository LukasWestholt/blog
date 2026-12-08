import rss from '@astrojs/rss'
import { siteConfig } from '@/site-config'
import { getPosts, langStaticPaths, postPath, type Lang } from '@/utils'
import { t } from '@/data/ui'
import type { APIContext } from 'astro'

// Feed je Sprache: /rss.xml (Deutsch) und /en/rss.xml (Englisch), mit denselben Beiträgen
// wie die jeweilige Startseite (inkl. Fallback auf die andere Sprache)
export function getStaticPaths() {
	return langStaticPaths()
}

export async function GET(context: APIContext) {
	const lang: Lang = (context.props?.lang as Lang | undefined) ?? 'de'
	const posts = await getPosts(undefined, lang)
	return rss({
		title: siteConfig.title,
		description: t(lang, 'siteDescription'),
		// mit Base, damit die Links auch in Previews (/preview/<branch>/) stimmen
		site: new URL(import.meta.env.BASE_URL, context.site ?? siteConfig.site).href,
		items: posts.map((post) => ({
			...post.data,
			// ohne führenden Slash: @astrojs/rss hängt den Pfad an site an
			link: postPath(post.id).slice(1)
		}))
	})
}
