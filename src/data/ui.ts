// Alle festen Texte der Oberfläche, je Sprache. Komponenten holen sie mit t(lang, 'key'),
// die Sprache kommt aus getLang(Astro.url) (siehe src/utils/lang.ts).
import type { Lang } from '../utils/lang'

const de = {
	siteDescription:
		'2Lukas ist ein entspannter Tech-Blog, in dem zwei Informatiker namens Lukas Tutorials, Einblicke und humorvolle Gedanken über Technik, Programmierung und die digitale Welt teilen.',
	home: 'Home',
	tags: 'Tags',
	showMenu: 'Menü öffnen',
	search: 'Suche',
	openSearch: 'Suche öffnen',
	close: 'Schließen',
	toggleTheme: 'Farbschema wechseln',
	latestPosts: 'Neueste Beiträge',
	viewAll: 'Alle anzeigen',
	category: 'Kategorie',
	allTags: 'Alle Tags',
	tagHeading: 'Alle Artikel für das Tag:',
	tagTitle: 'Artikel zum Thema',
	tagDescription: 'Alle Blogposts mit dem Tag',
	readPost: 'Beitrag lesen',
	goTo: 'Zu',
	imageOf: 'Bild zu',
	by: 'Von',
	published: 'Veröffentlicht',
	readingTime: 'Min. Lesezeit',
	editOnGithub:
		'Tippfehler oder Fehler entdeckt? Du kannst den Artikel direkt auf GitHub bearbeiten.',
	relatedPosts: 'Ähnliche Beiträge',
	noRelatedPosts: 'Noch keine ähnlichen Beiträge. 😢',
	tableOfContents: 'Inhalt',
	share: 'Teilen',
	shareMessage: 'Schau dir diesen Beitrag an',
	shareOnTwitter: 'Auf Twitter teilen',
	shareOnLinkedin: 'Auf LinkedIn teilen',
	copy: 'Kopieren',
	copied: '✓ Kopiert',
	copyCode: 'Code kopieren',
	readInOtherLang: '🇬🇧 Read in English',
	notTranslated: '🚫 Nicht übersetzt',
	imprint: 'Impressum',
	allRightsReserved: 'Alle Rechte vorbehalten.'
}

const en: typeof de = {
	siteDescription:
		'2Lukas is a laid-back tech blog where two computer scientists named Lukas share tutorials, insights, and witty takes on technology, coding, and the digital world around us.',
	home: 'Home',
	tags: 'Tags',
	showMenu: 'Show Menu',
	search: 'Search',
	openSearch: 'Open search',
	close: 'Close',
	toggleTheme: 'Toggle Theme',
	latestPosts: 'Latest Posts',
	viewAll: 'View All',
	category: 'Category',
	allTags: 'All Tags',
	tagHeading: 'All articles for the tag:',
	tagTitle: 'Articles about',
	tagDescription: 'All blog posts with the tag',
	readPost: 'Read Post',
	goTo: 'Go to',
	imageOf: 'Image of',
	by: 'By',
	published: 'Published',
	readingTime: 'min read',
	editOnGithub: 'Spotted a typo or error? You can edit this article directly on GitHub.',
	relatedPosts: 'Related Posts',
	noRelatedPosts: 'There are no related posts yet. 😢',
	tableOfContents: 'Contents',
	share: 'Share',
	shareMessage: 'Share this post',
	shareOnTwitter: 'Share on Twitter',
	shareOnLinkedin: 'Share on LinkedIn',
	copy: 'Copy',
	copied: '✓ Copied',
	copyCode: 'Copy code',
	readInOtherLang: '🇩🇪 Auf Deutsch lesen',
	notTranslated: '🚫 Not translated',
	imprint: 'Imprint',
	allRightsReserved: 'All rights reserved.'
}

export const UI = { de, en } as const satisfies Record<Lang, typeof de>
export type UIKey = keyof typeof de

export function t(lang: Lang, key: UIKey): string {
	return UI[lang][key]
}

// remarkReadingTime liefert "3 min read" (englisch, siehe src/utils/readTime.ts);
// hier wird daraus die Anzeige in der Seitensprache: "3 Min. Lesezeit" / "3 min read"
export function formatReadingTime(minutesRead: unknown, lang: Lang): string {
	if (minutesRead === undefined || minutesRead === null || minutesRead === '') return ''
	const minutes = typeof minutesRead === 'number' ? minutesRead : parseFloat(String(minutesRead))
	if (isNaN(minutes)) return String(minutesRead)
	return `${Math.max(1, Math.ceil(minutes))} ${t(lang, 'readingTime')}`
}
