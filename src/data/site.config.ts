// Sprachabhängige Texte (Beschreibung, Teilen-Text, …) stehen in src/data/ui.ts
interface SiteConfig {
	site: string
	author: string
	title: string
	paginationSize: number
}

export const siteConfig: SiteConfig = {
	site: 'https://2lukas.de/', // Write here your website url
	author: 'Lukas Westholt and Lukas Ruminski', // Site author
	title: '2Lukas', // Site title.
	paginationSize: 6 // Number of posts per page
}
