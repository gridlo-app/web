import type { MaybeRefOrGetter } from 'vue'

const OG_IMAGE = 'https://gridlo.app/og.png'

/** Title, description and the Open Graph card (one image, in English, for every language) for a page. */
export function usePageMeta(title: MaybeRefOrGetter<string>, description: MaybeRefOrGetter<string>) {
  const { t } = useI18n()

  useSeoMeta({
    title,
    description,
    ogTitle: title,
    ogDescription: description,
    ogImage: OG_IMAGE,
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: () => t('meta.ogAlt'),
    twitterImage: OG_IMAGE
  })
}
