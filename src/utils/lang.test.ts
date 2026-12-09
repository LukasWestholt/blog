import { describe, it, expect } from 'vitest'
import {
	counterpartPath,
	getLang,
	getLocale,
	getOgLocale,
	isEnglishPath,
	isUntranslatable,
	langOfPath,
	langParam,
	langStaticPaths,
	localizePath,
	postLang,
	postPath,
	postSlug,
	postSlugFromPath,
	stripLang
} from './lang'

describe('isEnglishPath / langOfPath', () => {
	it('detects English paths', () => {
		expect(isEnglishPath('/en')).toBe(true)
		expect(isEnglishPath('/en/')).toBe(true)
		expect(isEnglishPath('/en/post/foo/')).toBe(true)
		expect(langOfPath('/en/tags/')).toBe('en')
	})

	it('treats everything else as German', () => {
		expect(isEnglishPath('/')).toBe(false)
		expect(isEnglishPath('/post/foo/')).toBe(false)
		expect(langOfPath('/tags/')).toBe('de')
	})

	it('does not match paths that only start with "en"', () => {
		expect(isEnglishPath('/english/')).toBe(false)
		expect(isEnglishPath('/post/en/')).toBe(false)
	})
})

describe('getLang', () => {
	it('reads the language from a page URL', () => {
		expect(getLang(new URL('https://example.com/'))).toBe('de')
		expect(getLang(new URL('https://example.com/en/post/foo/'))).toBe('en')
	})
})

describe('getLocale / getOgLocale', () => {
	it('maps languages to locales', () => {
		expect(getLocale('de')).toBe('de-DE')
		expect(getLocale('en')).toBe('en-US')
		expect(getOgLocale('de')).toBe('de_DE')
		expect(getOgLocale('en')).toBe('en_US')
	})
})

describe('localizePath / langParam / langStaticPaths', () => {
	it('puts a language-neutral path into a language', () => {
		expect(localizePath('/', 'de')).toBe('/')
		expect(localizePath('/', 'en')).toBe('/en/')
		expect(localizePath('/tags/', 'de')).toBe('/tags/')
		expect(localizePath('/tags/', 'en')).toBe('/en/tags/')
	})

	it('gives German no URL prefix', () => {
		expect(langParam('de')).toBeUndefined()
		expect(langParam('en')).toBe('en')
	})

	it('builds one static path per language', () => {
		expect(langStaticPaths()).toEqual([
			{ params: { lang: undefined }, props: { lang: 'de' } },
			{ params: { lang: 'en' }, props: { lang: 'en' } }
		])
	})
})

describe('postLang / postSlug / postPath', () => {
	it('reads language and slug from a post id', () => {
		expect(postLang('calanyze')).toBe('de')
		expect(postLang('en/calanyze')).toBe('en')
		expect(postSlug('calanyze')).toBe('calanyze')
		expect(postSlug('en/calanyze')).toBe('calanyze')
	})

	it('builds the URL path of a post', () => {
		expect(postPath('calanyze')).toBe('/post/calanyze/')
		expect(postPath('en/calanyze')).toBe('/en/post/calanyze/')
	})
})

describe('stripLang / counterpartPath', () => {
	it('removes the /en prefix', () => {
		expect(stripLang('/en/post/foo/')).toBe('/post/foo/')
		expect(stripLang('/en/')).toBe('/')
		expect(stripLang('/en')).toBe('/')
		expect(stripLang('/english/')).toBe('/english/')
	})

	it('switches between the languages', () => {
		expect(counterpartPath('/')).toBe('/en/')
		expect(counterpartPath('/en/')).toBe('/')
		expect(counterpartPath('/post/foo/')).toBe('/en/post/foo/')
		expect(counterpartPath('/en/post/foo/')).toBe('/post/foo/')
		expect(counterpartPath('/category/projects/1')).toBe('/en/category/projects/1')
		expect(counterpartPath('/en/tags/')).toBe('/tags/')
	})
})

describe('postSlugFromPath', () => {
	it('extracts the slug of a post', () => {
		expect(postSlugFromPath('/post/calanyze/')).toBe('calanyze')
		expect(postSlugFromPath('/en/post/calanyze/')).toBe('calanyze')
		expect(postSlugFromPath('/post/calanyze')).toBe('calanyze')
	})

	it('returns null for other pages', () => {
		expect(postSlugFromPath('/')).toBeNull()
		expect(postSlugFromPath('/tags/')).toBeNull()
		expect(postSlugFromPath('/post/')).toBeNull()
	})
})

// Regression test for the trailing-slash bug: /impress/ was not matched against ['/impress'].
describe('isUntranslatable', () => {
	it('matches path without trailing slash', () => {
		expect(isUntranslatable('/impress')).toBe(true)
	})

	it('matches path with trailing slash', () => {
		expect(isUntranslatable('/impress/')).toBe(true)
	})

	it('does not match translatable paths', () => {
		expect(isUntranslatable('/')).toBe(false)
		expect(isUntranslatable('/post/foo/')).toBe(false)
		expect(isUntranslatable('/tags/')).toBe(false)
		expect(isUntranslatable('/category/projects/1/')).toBe(false)
	})

	it('strips /en prefix before matching', () => {
		expect(isUntranslatable('/en/impress')).toBe(true)
		expect(isUntranslatable('/en/impress/')).toBe(true)
	})

	it('does not falsely match paths that start with /impress', () => {
		expect(isUntranslatable('/impressum/')).toBe(false)
	})
})
