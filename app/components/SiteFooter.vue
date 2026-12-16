<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()

const socials = [
  { id: 'linkedin', href: 'https://www.linkedin.com/company/gridlo-app', icon: 'i-tabler-brand-linkedin' },
  { id: 'instagram', href: 'https://www.instagram.com/gridlo.app', icon: 'i-tabler-brand-instagram' },
  { id: 'github', href: 'https://github.com/gridlo-app', icon: 'i-tabler-brand-github' }
]
</script>

<template>
  <footer class="border-t border-panel-line">
    <div class="mx-auto flex max-w-280 flex-col gap-5 px-5 pt-7 pb-10 text-sm text-fg-muted sm:flex-row sm:items-center sm:justify-between">
      <div class="flex items-center gap-5">
        <NuxtLink
          :to="localePath('/')"
          :aria-label="t('nav.homeLink')"
          class="rounded-md"
        >
          <GridloLogo :size="18" />
        </NuxtLink>
        <div class="flex items-center gap-3">
          <a
            v-for="social in socials"
            :key="social.id"
            :href="social.href"
            :aria-label="t(`nav.${social.id}`)"
            rel="noopener"
            class="flex rounded-md hover:text-fg"
          >
            <UIcon
              :name="social.icon"
              class="size-5"
            />
          </a>
        </div>
      </div>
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
