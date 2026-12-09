import { describe, it, expect, vi, beforeEach } from 'vitest'
import type { CollectionEntry } from 'astro:content'
import type { APIContext } from 'astro'

vi.mock('astro:content', () => ({
	getCollection: vi.fn()
}))

import { getCollection } from 'astro:content'
import { GET } from '../[...lang]/rss.xml'

const mockGetCollection = vi.mocked(getCollection)

function makePost(
	id: string,
	overrides: Partial<CollectionEntry<'blog'>['data']> = {}
): CollectionEntry<'blog'> {
	return {
		id,
		body: '',
		collection: 'blog',
		data: {
			title: `Post ${id}`,
			description: 'desc',
			pubDate: new Date('2024-01-01'),
			category: 'IT',
			tags: [],
			draft: false,
			...overrides
		},
		render: vi.fn()
	} as unknown as CollectionEntry<'blog'>
}

function makeContext(lang?: 'de' | 'en'): APIContext {
	return {
		site: new URL('https://example.com/'),
		props: lang ? { lang } : {}
	} as unknown as APIContext
}

beforeEach(() => {
	vi.resetAllMocks()
})

describe('GET() rss feed', () => {
	it('excludes draft posts', async () => {
		mockGetCollection.mockResolvedValue([makePost('published'), makePost('draft', { draft: true })])
		const response = await GET(makeContext())
		const xml = await response.text()
		expect(xml).toContain('Post published')
		expect(xml).not.toContain('Post draft')
	})

	it('links each item to its post slug', async () => {
		mockGetCollection.mockResolvedValue([makePost('foo')])
		const response = await GET(makeContext())
		const xml = await response.text()
		expect(xml).toContain('<link>https://example.com/post/foo/</link>')
	})

	it('links English posts to their /en/ URL', async () => {
		mockGetCollection.mockResolvedValue([makePost('en/foo')])
		const xml = await (await GET(makeContext('en'))).text()
		expect(xml).toContain('<link>https://example.com/en/post/foo/</link>')
	})

	it('builds one feed per language, falling back to the other language', async () => {
		mockGetCollection.mockResolvedValue([
			makePost('both', { title: 'Beide DE' }),
			makePost('en/both', { title: 'Both EN' }),
			makePost('de-only', { title: 'Nur DE' }),
			makePost('en/en-only', { title: 'Only EN' })
		])

		const de = await (await GET(makeContext('de'))).text()
		expect(de).toContain('Beide DE')
		expect(de).toContain('Nur DE')
		expect(de).toContain('Only EN')
		expect(de).not.toContain('Both EN')

		const en = await (await GET(makeContext('en'))).text()
		expect(en).toContain('Both EN')
		expect(en).toContain('Only EN')
		expect(en).toContain('Nur DE')
		expect(en).not.toContain('Beide DE')
	})

	it('falls back to context.site when siteConfig has no site set', async () => {
		mockGetCollection.mockResolvedValue([makePost('foo')])
		const response = await GET({ site: undefined } as unknown as APIContext)
		expect(response.status).toBe(200)
	})
})
