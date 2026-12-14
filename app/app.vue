<script setup lang="ts">
import { de, en, es, fr, ja, pl } from '@nuxt/ui/locale'

const uiLocales = { de, en, es, fr, ja, pl }
const { locale } = useI18n()
const uiLocale = computed(() => uiLocales[locale.value as keyof typeof uiLocales] ?? en)

// hreflang, canonical, og:locale and <html lang> for the current page, as the i18n module builds them.
const i18nHead = useLocaleHead({ seo: true })

useHead({
  htmlAttrs: { lang: () => i18nHead.value.htmlAttrs.lang },
  link: () => i18nHead.value.link,
  meta: () => i18nHead.value.meta
})
</script>

<template>
  <UApp :locale="uiLocale">
    <NuxtPage />
  </UApp>
</template>
