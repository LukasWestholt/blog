// Sprachprinzip des Blogs: die URL bestimmt die Sprache.
//   "/…"    = Deutsch (Standard)
//   "/en/…" = Englisch
// Alles andere (html lang, Texte, Links, Datum, hreflang, RSS) wird daraus abgeleitet.
// Beiträge: deutsche liegen in src/content/blog/<slug>, englische in src/content/blog/en/<slug>.
// Pfade ohne Base (siehe stripBase in url.ts), außer bei getLang(url).
import { stripBase } from './url'

export const LANGS = ['de', 'en'] as const
export type Lang = (typeof LANGS)[number]
export const DEFAULT_LANG: Lang = 'de'

// Seiten, die es nur auf Deutsch gibt (z. B. Impressum, deutsches Rechtsdokument)
export const UNTRANSLATABLE_PATHS = ['/impress']

export function isEnglishPath(path: string): boolean {
	return path === '/en' || path.startsWith('/en/')
}

export function langOfPath(path: string): Lang {
	return isEnglishPath(path) ? 'en' : 'de'
}

// Sprache der aktuellen Seite, in Komponenten: getLang(Astro.url)
export function getLang(url: URL): Lang {
	return langOfPath(stripBase(url.pathname))
}

// "/en/post/foo/" -> "/post/foo/", "/en" -> "/"
export function stripLang(path: string): string {
	return path.replace(/^\/en(?=\/|$)/, '') || '/'
}

// Sprachneutralen Pfad in eine Sprache setzen: ("/tags/", "en") -> "/en/tags/"
export function localizePath(path: string, lang: Lang): string {
	if (lang === DEFAULT_LANG) return path
	return path === '/' ? `/${lang}/` : `/${lang}${path}`
}

// Derselbe Pfad in der anderen Sprache, ohne zu prüfen, ob es die Seite gibt
export function counterpartPath(path: string): string {
	return localizePath(stripLang(path), isEnglishPath(path) ? 'de' : 'en')
}

// Wert für den [...lang]-Parameter: Deutsch hat kein Präfix
export function langParam(lang: Lang): string | undefined {
	return lang === DEFAULT_LANG ? undefined : lang
}

// getStaticPaths für Seiten, die es einmal je Sprache gibt
export function langStaticPaths() {
	return LANGS.map((lang) => ({ params: { lang: langParam(lang) }, props: { lang } }))
}

// Sprache und Slug eines Beitrags aus seiner ID ("en/calanyze" -> en, "calanyze")
export function postLang(id: string): Lang {
	return id.startsWith('en/') ? 'en' : 'de'
}

export function postSlug(id: string): string {
	return id.replace(/^en\//, '')
}

// URL-Pfad eines Beitrags: "calanyze" -> "/post/calanyze/", "en/calanyze" -> "/en/post/calanyze/"
export function postPath(id: string): string {
	return localizePath(`/post/${postSlug(id)}/`, postLang(id))
}

// Slug eines Beitrags aus "/post/foo/" oder "/en/post/foo/", sonst null
export function postSlugFromPath(path: string): string | null {
	const match = path.match(/^\/(?:en\/)?post\/([^/]+)\/?$/)
	return match ? match[1] : null
}

export function isUntranslatable(path: string): boolean {
	const normalized = stripLang(path).replace(/\/$/, '') || '/'
	return UNTRANSLATABLE_PATHS.includes(normalized)
}

// Für toLocaleDateString und Co.
export function getLocale(lang: Lang): string {
	return lang === 'en' ? 'en-US' : 'de-DE'
}

// Für <meta property="og:locale">
export function getOgLocale(lang: Lang): string {
	return lang === 'en' ? 'en_US' : 'de_DE'
}
