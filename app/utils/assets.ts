// Languages with their own files; the others show the English ones.
// Images (public/images/) and store badges (public/badges/) are listed apart, so a language can get its images
// before its official badges are in place, without a broken badge.
const LOCALIZED_IMAGES = ['en', 'pl', 'de', 'es', 'fr', 'ja']
const LOCALIZED_BADGES = ['en', 'pl']

export const assetLocale = (locale: string) => (LOCALIZED_IMAGES.includes(locale) ? locale : 'en')
export const badgeLocale = (locale: string) => (LOCALIZED_BADGES.includes(locale) ? locale : 'en')
