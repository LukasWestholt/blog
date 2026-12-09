import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'

// With a redefined `white`, `bg-white` and the CSS keyword `white` are two different colors.
test('does not redefine white', () => {
	const css = readFileSync('src/styles/global.css', 'utf8')

	expect(css).not.toContain('--color-white:')
})
