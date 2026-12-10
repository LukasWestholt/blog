import { readFileSync } from 'node:fs'
import { test as base, expect } from '@playwright/test'

export const test = base.extend({
	page: async ({ page, baseURL }, use) => {
		// Disqus and other third parties would make runs flaky
		await page.route(
			(url) => url.protocol.startsWith('http') && url.origin !== baseURL,
			(route) => route.abort()
		)
		await use(page)
	}
})

export { expect }

export function sitePaths(): string[] {
	const dist = process.env.E2E_PAGES_DIST ?? 'dist'
	const sitemap = readFileSync(`${dist}/sitemap-0.xml`, 'utf8')
	return [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => new URL(match[1]!).pathname)
}
