import { describe, it, expect } from 'vitest'
import { revealInBatches } from './infiniteScroll'

type Callback = IntersectionObserverCallback

function setup(count: number) {
	const items = Array.from({ length: count }, () => ({ style: { display: '' } }))
	const list = { children: items } as unknown as HTMLElement
	const sentinel = {} as HTMLElement

	const calls: string[] = []
	let callback!: Callback
	let options: IntersectionObserverInit | undefined
	const observer = {
		observe: () => calls.push('observe'),
		unobserve: () => calls.push('unobserve')
	} as unknown as IntersectionObserver
	const factory = (cb: Callback, opts: IntersectionObserverInit) => {
		callback = cb
		options = opts
		return observer
	}

	const scroll = (isIntersecting = true) =>
		callback([{ isIntersecting } as IntersectionObserverEntry], observer)
	const visible = () => items.filter((i) => i.style.display !== 'none').length

	return { items, list, sentinel, factory, calls, scroll, visible, getOptions: () => options }
}

describe('revealInBatches', () => {
	it('does nothing when everything already fits in the first batch', () => {
		const t = setup(6)

		expect(revealInBatches(t.list, t.sentinel, 6, t.factory)).toBe(false)
		expect(t.visible()).toBe(6)
		expect(t.calls).toEqual([])
	})

	it('hides everything past the first batch and starts observing', () => {
		const t = setup(14)

		expect(revealInBatches(t.list, t.sentinel, 6, t.factory)).toBe(true)
		expect(t.visible()).toBe(6)
		expect(t.items[5].style.display).toBe('')
		expect(t.items[6].style.display).toBe('none')
		expect(t.calls).toEqual(['observe'])
	})

	it('does not count a script between the posts as one of them', () => {
		const t = setup(7)
		const script = { tagName: 'SCRIPT', style: { display: '' } }
		;(t.list.children as unknown as object[]) = [t.items[0], script, ...t.items.slice(1)]

		revealInBatches(t.list, t.sentinel, 6, t.factory)

		expect(t.visible()).toBe(6)
	})

	it('keeps enough batches visible to restore a scroll position', () => {
		const t = setup(20)
		t.items.forEach((item, i) =>
			Object.assign(item, { getBoundingClientRect: () => ({ top: i * 100 }) })
		)

		revealInBatches(t.list, t.sentinel, 6, t.factory, 750)

		expect(t.visible()).toBe(12)
		t.scroll()
		expect(t.visible()).toBe(18)
	})

	it('preloads before the sentinel is actually on screen', () => {
		const t = setup(10)
		revealInBatches(t.list, t.sentinel, 6, t.factory)

		expect(t.getOptions()?.rootMargin).toBe('0px 0px 600px 0px')
	})

	it('ignores callbacks where the sentinel is not intersecting', () => {
		const t = setup(14)
		revealInBatches(t.list, t.sentinel, 6, t.factory)

		t.scroll(false)

		expect(t.visible()).toBe(6)
		expect(t.calls).toEqual(['observe'])
	})

	it('reveals one batch per intersection and keeps observing while items remain', () => {
		const t = setup(14)
		revealInBatches(t.list, t.sentinel, 6, t.factory)

		t.scroll()

		expect(t.visible()).toBe(12)
		expect(t.calls).toEqual(['observe', 'unobserve', 'observe'])
	})

	it('stops observing once the last (partial) batch is shown', () => {
		const t = setup(14)
		revealInBatches(t.list, t.sentinel, 6, t.factory)

		t.scroll()
		t.scroll()

		expect(t.visible()).toBe(14)
		expect(t.calls).toEqual(['observe', 'unobserve', 'observe', 'unobserve'])
	})

	it('stops exactly at the end when the count is a multiple of the batch size', () => {
		const t = setup(12)
		revealInBatches(t.list, t.sentinel, 6, t.factory)

		t.scroll()

		expect(t.visible()).toBe(12)
		expect(t.calls).toEqual(['observe', 'unobserve'])
	})
})
