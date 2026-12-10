import { defineConfig, devices } from '@playwright/test'

const port = 4329
const dist = process.env.E2E_DIST ?? 'dist'

export default defineConfig({
	testDir: 'e2e',
	fullyParallel: true,
	// Playwright only uses half the cores by default
	workers: process.env.CI ? '100%' : undefined,
	forbidOnly: !!process.env.CI,
	reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : 'list',
	// baselines are generated from the base branch on every run, never committed
	snapshotPathTemplate: '.e2e/snapshots/{projectName}/{arg}{ext}',
	expect: {
		// long pages can take more than the default 5s when all workers are busy
		toHaveScreenshot: { maxDiffPixels: 50, timeout: 20_000 }
	},
	use: {
		...devices['Desktop Chrome'],
		baseURL: `http://localhost:${port}`,
		trace: 'retain-on-failure'
	},
	projects: [
		{ name: 'smoke', testMatch: 'smoke.spec.ts' },
		{ name: 'visual-desktop', testMatch: 'visual.spec.ts', use: { colorScheme: 'light' } },
		{
			name: 'visual-mobile',
			testMatch: 'visual.spec.ts',
			use: { colorScheme: 'dark', viewport: { width: 390, height: 844 } }
		}
	],
	webServer: {
		command: `pnpm exec astro preview --outDir ${dist} --port ${port} --ignore-lock`,
		url: `http://localhost:${port}`,
		reuseExistingServer: false
	}
})
