import { describe, it, expect, vi, beforeEach } from 'vitest'
import type { CollectionEntry } from 'astro:content'

vi.mock('astro:content', () => ({
	getCollection: vi.fn()
}))

import { getCollection } from 'astro:content'
import { getTranslationPath } from './translation'

const makePost = (id: string, category: string, tags: string[]) =>
	({ id, data: { category, tags, pubDate: new Date('2024-01-01') } }) as CollectionEntry<'blog'>

beforeEach(() => {
	vi.mocked(getCollection).mockResolvedValue([
		makePost('foo', 'Projects', ['Fußball', 'Open Source']),
		makePost('en/foo', 'IT', ['Football', 'Open Source'])
	])
})

describe('getTranslationPath()', () => {
	it('links a tag page that exists in both languages', async () => {
		expect(await getTranslationPath('/tags/open-source/')).toBe('/en/tags/open-source/')
	})

	it('returns null for a tag the other language does not have', async () => {
		expect(await getTranslationPath('/tags/fu%C3%9Fball/')).toBeNull()
		expect(await getTranslationPath('/en/tags/football/')).toBeNull()
	})

	it('returns null for a category the other language does not have', async () => {
		expect(await getTranslationPath('/category/projects/1/')).toBeNull()
	})

	it('still links the tag overview', async () => {
		expect(await getTranslationPath('/tags/')).toBe('/en/tags/')
	})
})
