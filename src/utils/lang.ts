// Sprachlogik an einer Stelle. Alle Pfade hier sind ohne Base (siehe stripBase in url.ts):
// Deutsch liegt auf "/", Englisch unter "/en/".

export type Lang = 'de' | 'en'

// Seiten, die es nur auf Deutsch gibt (z. B. Impressum, deutsches Rechtsdokument)
export const UNTRANSLATABLE_PATHS = ['/impress']

export function isEnglishPath(path: string): boolean {
	return path === '/en' || path.startsWith('/en/')
}

export function getLang(path: string): Lang {
	return isEnglishPath(path) ? 'en' : 'de'
}

// Für toLocaleDateString und Co.
export function getLocale(lang: Lang): string {
	return lang === 'en' ? 'en-US' : 'de-DE'
}

// "/en/post/foo/" -> "/post/foo/", "/en" -> "/"
export function stripLang(path: string): string {
	return path.replace(/^\/en(?=\/|$)/, '') || '/'
}

// Derselbe Pfad in der anderen Sprache, ohne zu prüfen, ob es die Seite gibt
export function counterpartPath(path: string): string {
	if (isEnglishPath(path)) return stripLang(path)
	return path === '/' ? '/en/' : `/en${path}`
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
