import type { MaybeRefOrGetter } from 'vue'

/** Title, description and the Open Graph card (public/og/og-<locale>.png) for a page. */
export function usePageMeta(title: MaybeRefOrGetter<string>, description: MaybeRefOrGetter<string>) {
  const { t, locale } = useI18n()
  const ogImage = () => `https://gridlo.app/og/og-${locale.value}.png`

  useSeoMeta({
    title,
    description,
    ogTitle: title,
    ogDescription: description,
    ogImage,
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: () => t('meta.ogAlt'),
    twitterImage: ogImage
  })
}
