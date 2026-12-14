// Languages with their own files in public/images/ and public/badges/; the others show the English ones.
const LOCALIZED_ASSETS = ['en', 'pl']

export const assetLocale = (locale: string) => (LOCALIZED_ASSETS.includes(locale) ? locale : 'en')
