import type { MaybeRefOrGetter } from 'vue'

const SITE_URL = 'https://gridlo.app'

/** Title, description and the Open Graph card (one per language) for a page. */
export function usePageMeta(title: MaybeRefOrGetter<string>, description: MaybeRefOrGetter<string>) {
  const { t, locale } = useI18n()
  const image = computed(() => `${SITE_URL}/og${locale.value === 'en' ? '' : `-${locale.value}`}.png`)

  useSeoMeta({
    title,
    description,
    ogTitle: title,
    ogDescription: description,
    ogImage: image,
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: () => t('meta.ogAlt'),
    twitterImage: image
  })
}
