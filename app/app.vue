<script setup lang="ts">
import { en, pl } from '@nuxt/ui/locale'

const { locale } = useI18n()
const uiLocale = computed(() => (locale.value === 'pl' ? pl : en))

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
