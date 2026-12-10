import type { Page } from '@playwright/test'
import { test, expect, sitePaths } from './helpers'

// scrolls through the page so infinite scroll and lazy images have loaded everything
async function loadEverything(page: Page) {
	await expect(async () => {
		await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight }))
		const pending = await page.evaluate(
			() =>
				[...document.querySelectorAll<HTMLElement>('[data-infinite] > article')].filter(
					(el) => el.style.display === 'none'
				).length +
				[...document.images].filter((img) => img.checkVisibility() && !img.complete).length
		)
		expect(pending).toBe(0)
	}).toPass()
	await page.evaluate(async () => {
		await document.fonts.ready
		window.scrollTo({ top: 0, behavior: 'instant' })
	})
}

for (const path of sitePaths()) {
	test(path, async ({ page }) => {
		// the entry animation only runs when this isn't set yet
		await page.addInitScript(() => localStorage.setItem('animations', 'false'))
		await page.goto(path)
		await loadEverything(page)
		const name = path.replace(/^\/|\/$/g, '').replaceAll('/', '_') || 'home'
		// long pages can take more than the default 5s when all workers are busy
		await expect(page).toHaveScreenshot(`${name}.png`, { fullPage: true, timeout: 20_000 })
	})
}
