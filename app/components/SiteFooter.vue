<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
</script>

<template>
  <footer class="border-t border-panel-line">
    <div class="mx-auto flex max-w-280 flex-col gap-5 px-5 pt-7 pb-10 text-sm text-fg-muted sm:flex-row sm:items-center sm:justify-between">
      <NuxtLink
        :to="localePath('/')"
        :aria-label="t('nav.homeLink')"
        class="self-start rounded-md sm:self-auto"
      >
        <GridloLogo :size="18" />
      </NuxtLink>
      <div class="flex flex-wrap items-center gap-x-5 gap-y-3">
        <NuxtLink
          :to="localePath('/privacy')"
          class="underline-offset-4 hover:text-fg hover:underline"
        >
          {{ t('nav.privacyPolicy') }}
        </NuxtLink>
        <NuxtLink
          :to="localePath('/support')"
          class="underline-offset-4 hover:text-fg hover:underline"
        >
          {{ t('nav.support') }}
        </NuxtLink>
        <NuxtLink
          :to="localePath('/design')"
          class="underline-offset-4 hover:text-fg hover:underline"
        >
          {{ t('nav.design') }}
        </NuxtLink>
        <LangSwitch />
        <span>© 2026 gridlo.app</span>
      </div>
    </div>
  </footer>
</template>
