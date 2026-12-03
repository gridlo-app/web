export type LegalPageId = 'privacy' | 'support'

export interface LegalDoc {
  meta: {
    title: string
    description: string
    heading: string
    subtitle?: string
    updated?: string
  }
  html: string
}

const docs = import.meta.glob<LegalDoc>('../../content/*/*.md', { import: 'default', eager: true })

export function legalDoc(locale: string, page: LegalPageId): LegalDoc {
  const doc = docs[`../../content/${locale}/${page}.md`] ?? docs[`../../content/en/${page}.md`]
  if (!doc) throw new Error(`content/en/${page}.md is missing`)
  return doc
}
