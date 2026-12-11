import { getCollection } from 'astro:content'
import {
	counterpartPath,
	isEnglishPath,
	isUntranslatable,
	postSlugFromPath,
	stripLang
} from './lang'
import { getCategories, getTags } from './post'

// Pfad der Übersetzung einer Seite (ohne Base) oder null, wenn es keine gibt.
// Beiträge, Tag- und Kategorieseiten müssen in der anderen Sprache wirklich existieren.
// Genutzt vom LanguageSwitcher und für die hreflang-Links in BaseHead.
export async function getTranslationPath(path: string): Promise<string | null> {
	if (isUntranslatable(path)) return null

	const slug = postSlugFromPath(path)
	if (slug !== null) {
		const targetId = isEnglishPath(path) ? slug : `en/${slug}`
		const posts = await getCollection('blog', (post) => !post.data.draft)
		if (!posts.some((post) => post.id === targetId)) return null
	}

	const [, kind, name] = stripLang(path).match(/^\/(tags|category)\/([^/]+)/) ?? []
	if (name) {
		const targetLang = isEnglishPath(path) ? 'de' : 'en'
		const names = await (kind === 'tags' ? getTags : getCategories)(targetLang)
		const wanted = decodeURIComponent(name)
		if (!names.some((n) => n.toLowerCase().replace(/\s+/g, '-') === wanted)) return null
	}

	return counterpartPath(path)
}
