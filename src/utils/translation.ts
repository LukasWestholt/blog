import { getCollection } from 'astro:content'
import { counterpartPath, isEnglishPath, isUntranslatable, postSlugFromPath } from './lang'

// Pfad der Übersetzung einer Seite (ohne Base) oder null, wenn es keine gibt.
// Beiträge müssen in der anderen Sprache wirklich existieren; Listen (Startseite, Kategorien,
// Tags) gibt es dank der Fallbacks in getPosts immer in beiden Sprachen.
// Genutzt vom LanguageSwitcher und für die hreflang-Links in BaseHead.
export async function getTranslationPath(path: string): Promise<string | null> {
	if (isUntranslatable(path)) return null

	const slug = postSlugFromPath(path)
	if (slug !== null) {
		const targetId = isEnglishPath(path) ? slug : `en/${slug}`
		const posts = await getCollection('blog', (post) => !post.data.draft)
		if (!posts.some((post) => post.id === targetId)) return null
	}

	return counterpartPath(path)
}
