<script setup lang="ts">
defineProps<{
  home?: boolean
}>()

const { t } = useI18n()
const localePath = useLocalePath()

const scrolled = ref(false)
const onScroll = () => {
  scrolled.value = window.scrollY > 8
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <header
    class="sticky top-0 z-20 border-b transition-colors"
    :class="scrolled ? 'border-panel-line bg-page/80 backdrop-blur-md' : home ? 'border-transparent' : 'border-panel-line'"
  >
    <div class="mx-auto flex max-w-280 items-center justify-between gap-4 px-5 py-4 sm:py-7">
      <NuxtLink
        :to="localePath('/')"
        :aria-label="t('nav.homeLink')"
        class="rounded-md"
      >
        <GridloLogo :size="home ? 26 : 24" />
      </NuxtLink>

      <div
        v-if="home"
        class="flex items-center gap-4.5"
      >
        <LangSwitch menu />
        <a
          href="#download"
          class="rounded-[10px] border border-panel-line px-4 py-2.5 text-[15px] font-medium text-fg transition-colors hover:border-btn-line"
        >
          {{ t('nav.download') }}
        </a>
      </div>

      <nav
        v-else
        class="flex items-center gap-4 text-[15px] sm:gap-6"
      >
        <NuxtLink
          :to="localePath('/')"
          class="text-fg-muted hover:text-fg"
        >
          {{ t('nav.home') }}
        </NuxtLink>
        <NuxtLink
          :to="localePath('/support')"
          class="text-fg-muted hover:text-fg"
          active-class="text-fg"
        >
          {{ t('nav.support') }}
        </NuxtLink>
        <NuxtLink
          :to="localePath('/privacy')"
          class="text-fg-muted hover:text-fg"
          active-class="text-fg"
        >
          {{ t('nav.privacy') }}
        </NuxtLink>
        <LangSwitch menu />
      </nav>
    </div>
  </header>
</template>
