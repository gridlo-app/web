<script setup lang="ts">
import type { NuxtError } from '#app'

defineProps<{
  error: NuxtError
}>()

const { t } = useI18n()
const localePath = useLocalePath()

usePageMeta(() => t('meta.notFound.title'), () => t('meta.notFound.description'))
useSeoMeta({ robots: 'noindex' })
</script>

<template>
  <UApp>
    <div class="flex min-h-dvh flex-col">
      <SiteHeader />
      <main class="mx-auto flex w-full max-w-180 grow flex-col items-start justify-center gap-6 px-5 py-20">
        <GridloMark :size="56" />
        <p class="font-display text-sm font-semibold text-fg-muted">
          {{ error.statusCode }}
        </p>
        <h1 class="font-display text-[40px] leading-[1.05] font-bold tracking-tight sm:text-[52px]">
          {{ t('notFound.title') }}
        </h1>
        <p class="text-lg text-fg-muted">
          {{ t('notFound.text') }}
        </p>
        <UButton
          :to="localePath('/')"
          :label="t('notFound.back')"
          icon="i-tabler-arrow-left"
          size="lg"
        />
      </main>
      <SiteFooter />
    </div>
  </UApp>
</template>
