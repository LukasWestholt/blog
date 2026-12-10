import { test, expect, sitePaths } from './helpers'

for (const path of sitePaths()) {
	test(`${path} loads without errors`, async ({ page, baseURL }) => {
		const errors: string[] = []
		page.on('pageerror', (error) => errors.push(error.message))
		page.on('response', (response) => {
			if (response.url().startsWith(baseURL!) && response.status() >= 400)
				errors.push(`${response.status()} ${response.url()}`)
		})

		const response = await page.goto(path)
		expect(response?.status()).toBe(200)
		await expect(page.locator('main')).toBeVisible()
		await page.waitForLoadState('networkidle')
		expect(errors).toEqual([])
	})
}

test('search finds a post', async ({ page }) => {
	await page.goto('/')
	await page.locator('button[data-open-modal]').click()
	await page.locator('.pagefind-ui__search-input').fill('Calanyze')
	await expect(page.locator('.pagefind-ui__result-link').first()).toContainText(/calanyze/i)
})

test('theme toggle switches and persists', async ({ page }) => {
	await page.emulateMedia({ colorScheme: 'light' })
	await page.goto('/')
	const html = page.locator('html')
	await expect(html).toHaveClass(/\blight\b/)
	await page.locator('theme-toggle').click()
	await expect(html).toHaveClass(/\bdark\b/)
	await page.reload()
	await expect(html).toHaveClass(/\bdark\b/)
})

test('language switcher leads to the translation and back', async ({ page }) => {
	await page.goto('/post/calanyze/')
	await page.locator('a[href="/en/post/calanyze/"]').first().click()
	await expect(page).toHaveURL('/en/post/calanyze/')
	await expect(page.locator('html')).toHaveAttribute('lang', 'en')
	await page.locator('a[href="/post/calanyze/"]').first().click()
	await expect(page.locator('html')).toHaveAttribute('lang', 'de')
})

test('opening a post keeps scripts working after the view transition', async ({ page }) => {
	await page.goto('/')
	await page.locator('article a[href*="/post/"]').first().click()
	await expect(page).toHaveURL(/\/post\//)
	await page.locator('button[data-open-modal]').click()
	await expect(page.locator('#search dialog')).toBeVisible()
})

test('scrolling reveals every post', async ({ page }) => {
	await page.goto('/')
	const posts = page.locator('[data-infinite] > article')
	const total = await posts.count()
	await expect(async () => {
		await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight }))
		await expect(posts.filter({ visible: true })).toHaveCount(total, { timeout: 500 })
	}).toPass()
})

test('mobile menu opens', async ({ page }) => {
	await page.setViewportSize({ width: 390, height: 844 })
	await page.goto('/')
	const drawer = page.locator('#astro-header-drawer')
	await expect(drawer).not.toBeInViewport()
	await page.locator('#astro-header-drawer-button').click()
	await expect(drawer).toBeInViewport()
})
