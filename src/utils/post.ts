import type { CollectionEntry } from 'astro:content'
import { getCollection } from 'astro:content'
import { CATEGORIES } from '@/data/categories'
import { postLang, postSlug, type Lang } from './lang'

// 'all' = beide Sprachen ohne Fallback-Logik (z. B. um alle Tags/Kategorien zu sammeln)
type LangFilter = Lang | 'all'

export const getCategories = async (lang: LangFilter = 'de') => {
	const posts = await getPosts(undefined, lang)
	const categories = new Set(posts.map((post) => post.data.category))
	return Array.from(categories).sort((a, b) =>
		CATEGORIES.indexOf(a) < CATEGORIES.indexOf(b) ? -1 : 1
	)
}

export const getPosts = async (max?: number, lang: LangFilter = 'de') => {
	const allPosts = await getCollection('blog')
	const publishedPosts = allPosts.filter((post) => !post.data.draft)

	return publishedPosts
		.filter((post) => {
			if (lang === 'all') return true

			// Beitrag in der gewünschten Sprache: immer zeigen
			if (postLang(post.id) === lang) return true
			// sonst nur als Fallback, wenn es ihn in der gewünschten Sprache nicht gibt
			const slug = postSlug(post.id)
			return !publishedPosts.some((p) => postLang(p.id) === lang && postSlug(p.id) === slug)
		})
		.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf())
		.slice(0, max)
}

export const getTags = async (lang: LangFilter = 'de') => {
	const posts = await getPosts(undefined, lang)
	// Map nutzen, um die Original-Schreibweise zu behalten, aber Duplikate auszufiltern
	const tagsMap = new Map<string, string>()
	posts.forEach((post) => {
		post.data.tags.forEach((tag) => {
			if (tag != '') {
				if (!tagsMap.has(tag.toLowerCase())) {
					tagsMap.set(tag.toLowerCase(), tag)
				}
			}
		})
	})

	return Array.from(tagsMap.values())
}

export const getPostByTag = async (tag: string, lang: LangFilter = 'de') => {
	const posts = await getPosts(undefined, lang)
	const lowercaseTag = tag.toLowerCase()
	return posts.filter((post) =>
		post.data.tags.some((postTag) => postTag.toLowerCase() === lowercaseTag)
	)
}

export const filterPostsByCategory = async (category: string, lang: LangFilter = 'de') => {
	const posts = await getPosts(undefined, lang)
	return posts.filter((post) => post.data.category.toLowerCase() === category)
}

export const getRelatedPosts = async (
	currentPost: CollectionEntry<'blog'>,
	lang: LangFilter = 'de',
	max = 3
) => {
	const posts = await getPosts(undefined, lang)
	const byCategory = posts.filter(
		(p) => p.id !== currentPost.id && p.data.category === currentPost.data.category
	)
	if (byCategory.length >= max) return byCategory.slice(0, max)
	const tagSet = new Set(currentPost.data.tags.map((t) => t.toLowerCase()))
	const byTag = posts.filter(
		(p) =>
			p.id !== currentPost.id &&
			!byCategory.includes(p) &&
			p.data.tags.some((t) => tagSet.has(t.toLowerCase()))
	)
	return [...byCategory, ...byTag].slice(0, max)
}
