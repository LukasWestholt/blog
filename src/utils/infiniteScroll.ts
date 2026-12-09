type ObserverFactory = (
	cb: IntersectionObserverCallback,
	options: IntersectionObserverInit
) => IntersectionObserver

const defaultFactory: ObserverFactory = (cb, options) => new IntersectionObserver(cb, options)

/**
 * Hides everything past the first `batch` children of `list` and reveals the next
 * `batch` each time `sentinel` scrolls into view. Returns false if there was nothing to do.
 * Batches starting above `restoreBottom` (px from the viewport top) stay visible, otherwise
 * going back would shrink the page and lose the scroll position.
 */
export function revealInBatches(
	list: HTMLElement,
	sentinel: HTMLElement,
	batch: number,
	createObserver: ObserverFactory = defaultFactory,
	restoreBottom = 0
): boolean {
	// Astro puts a component's <script> right next to its first instance, i.e. into the list
	const items = (Array.from(list.children) as HTMLElement[]).filter((el) => el.tagName !== 'SCRIPT')
	const needed = restoreBottom
		? items.filter((el) => el.getBoundingClientRect().top < restoreBottom).length
		: 0
	let shown = Math.max(1, Math.ceil(needed / batch)) * batch
	if (items.length <= shown) return false

	items.slice(shown).forEach((el) => (el.style.display = 'none'))

	const observer = createObserver(
		(entries) => {
			if (!entries.some((e) => e.isIntersecting)) return
			items.slice(shown, shown + batch).forEach((el) => (el.style.display = ''))
			shown += batch
			observer.unobserve(sentinel)
			// observing again makes the browser re-report, so a tall screen keeps loading until it's filled
			if (shown < items.length) observer.observe(sentinel)
		},
		{ rootMargin: '0px 0px 600px 0px' }
	)
	observer.observe(sentinel)
	return true
}
