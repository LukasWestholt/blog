import { describe, it, expect } from 'vitest'
import {
	counterpartPath,
	getLang,
	getLocale,
	isEnglishPath,
	isUntranslatable,
	postSlugFromPath,
	stripLang
} from './lang'

describe('isEnglishPath / getLang', () => {
	it('detects English paths', () => {
		expect(isEnglishPath('/en')).toBe(true)
		expect(isEnglishPath('/en/')).toBe(true)
		expect(isEnglishPath('/en/post/foo/')).toBe(true)
		expect(getLang('/en/tags/')).toBe('en')
	})

	it('treats everything else as German', () => {
		expect(isEnglishPath('/')).toBe(false)
		expect(isEnglishPath('/post/foo/')).toBe(false)
		expect(getLang('/tags/')).toBe('de')
	})

	it('does not match paths that only start with "en"', () => {
		expect(isEnglishPath('/english/')).toBe(false)
		expect(isEnglishPath('/post/en/')).toBe(false)
	})
})

describe('getLocale', () => {
	it('maps languages to date locales', () => {
		expect(getLocale('de')).toBe('de-DE')
		expect(getLocale('en')).toBe('en-US')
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
