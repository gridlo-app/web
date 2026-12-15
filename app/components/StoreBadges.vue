<script setup lang="ts">
const { t, locale } = useI18n()
const { stores } = useAppConfig()

// Spec: only the official badges, unchanged. Files in public/badges/, one per store and language.
const badges = computed(() => [
  stores.ios && {
    href: stores.ios,
    src: `/badges/app-store-${badgeLocale(locale.value)}.svg`,
    alt: t('stores.appStore'),
    width: 120,
    height: 40
  },
  stores.android && {
    href: stores.android,
    src: `/badges/google-play-${badgeLocale(locale.value)}.png`,
    alt: t('stores.googlePlay'),
    width: 646,
    height: 250
  }
].filter(badge => !!badge))
</script>

<template>
  <div
    v-if="badges.length"
    class="flex flex-wrap gap-3"
  >
    <a
      v-for="badge in badges"
      :key="badge.href"
      :href="badge.href"
      rel="noopener"
    >
      <img
        :src="badge.src"
        :alt="badge.alt"
        :width="badge.width"
        :height="badge.height"
        class="h-13 w-auto"
      >
    </a>
  </div>
</template>
