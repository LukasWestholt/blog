import { describe, it, expect } from 'vitest'
import { UI, t, formatReadingTime } from './ui'

describe('UI texts', () => {
	it('has every key in both languages, none empty', () => {
		expect(Object.keys(UI.en).sort()).toEqual(Object.keys(UI.de).sort())
		for (const lang of ['de', 'en'] as const) {
			for (const value of Object.values(UI[lang])) expect(value).not.toBe('')
		}
	})

	it('returns the text for the given language', () => {
		expect(t('de', 'relatedPosts')).toBe('Ähnliche Beiträge')
		expect(t('en', 'relatedPosts')).toBe('Related Posts')
	})
})

describe('formatReadingTime', () => {
	it('formats the remark plugin output in the page language', () => {
		expect(formatReadingTime('3 min read', 'de')).toBe('3 Min. Lesezeit')
		expect(formatReadingTime('3 min read', 'en')).toBe('3 min read')
	})

	it('rounds up and never shows 0 minutes', () => {
		expect(formatReadingTime(2.2, 'en')).toBe('3 min read')
		expect(formatReadingTime('0 min read', 'de')).toBe('1 Min. Lesezeit')
	})

	it('returns empty text without a value and keeps unparsable values', () => {
		expect(formatReadingTime(undefined, 'de')).toBe('')
		expect(formatReadingTime('', 'de')).toBe('')
		expect(formatReadingTime('kurz', 'de')).toBe('kurz')
	})
})
