const SITE_URL = 'https://gridlo.app'
const PAGES = ['/', '/privacy', '/support', '/design']
const LOCALES = [
  { code: 'en', language: 'en-US', prefix: '' },
  { code: 'pl', language: 'pl-PL', prefix: '/pl' },
  { code: 'de', language: 'de-DE', prefix: '/de' },
  { code: 'es', language: 'es-ES', prefix: '/es' },
  { code: 'fr', language: 'fr-FR', prefix: '/fr' },
  { code: 'ja', language: 'ja-JP', prefix: '/ja' }
]

const url = (prefix: string, page: string) => `${SITE_URL}${prefix}${page === '/' ? '' : page}`

export default defineEventHandler((event) => {
  const entries = PAGES.flatMap(page => LOCALES.map((locale) => {
    const alternates = LOCALES
      .map(alt => `<xhtml:link rel="alternate" hreflang="${alt.language}" href="${url(alt.prefix, page)}"/>`)
      .join('')
    const fallback = `<xhtml:link rel="alternate" hreflang="x-default" href="${url('', page)}"/>`
    return `<url><loc>${url(locale.prefix, page)}</loc>${alternates}${fallback}</url>`
  }))

  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${entries.join('')}</urlset>\n`
})
