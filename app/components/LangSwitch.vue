<script setup lang="ts">
const { locale, locales, t } = useI18n()
const switchLocalePath = useSwitchLocalePath()
</script>

<template>
  <nav
    :aria-label="t('nav.language')"
    class="inline-flex items-center gap-1.5 text-[13px] tracking-wide"
  >
    <template
      v-for="(item, i) in locales"
      :key="item.code"
    >
      <span
        v-if="i"
        aria-hidden="true"
        class="text-btn-line"
      >·</span>
      <NuxtLink
        :to="switchLocalePath(item.code)"
        :lang="item.code"
        :hreflang="item.language"
        :aria-current="item.code === locale ? 'true' : undefined"
        :class="item.code === locale ? 'font-semibold text-fg' : 'text-fg-muted hover:text-fg'"
      >
        {{ item.code.toUpperCase() }}
      </NuxtLink>
    </template>
  </nav>
</template>
