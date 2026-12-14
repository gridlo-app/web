<script setup lang="ts">
const props = defineProps<{
  page: LegalPageId
}>()

const { t, locale } = useI18n()
const doc = computed(() => legalDoc(locale.value, props.page))

const subtitle = computed(() => {
  const { updated, subtitle } = doc.value.meta
  if (!updated) return subtitle
  const date = new Intl.DateTimeFormat(locale.value === 'en' ? 'en-GB' : locale.value, { dateStyle: 'long' })
    .format(new Date(updated))
  return t('legal.lastUpdated', { date })
})

usePageMeta(() => doc.value.meta.title, () => doc.value.meta.description)
</script>

<template>
  <div class="flex min-h-dvh flex-col">
    <SiteHeader />
    <main class="mx-auto w-full max-w-180 grow px-5 pt-14 pb-20 sm:pt-20 sm:pb-24">
      <h1 class="font-display text-[40px] leading-[1.05] font-bold tracking-tight sm:text-[52px]">
        {{ doc.meta.heading }}
      </h1>
      <p
        v-if="subtitle"
        class="mt-2.5 text-sm text-fg-muted"
      >
        {{ subtitle }}
      </p>
      <!-- eslint-disable-next-line vue/no-v-html -- our own Markdown from content/, built at build time -->
      <article v-html="doc.html" />
    </main>
    <SiteFooter />
  </div>
</template>

<style scoped>
article {
  color: color-mix(in srgb, var(--hd-text) 85%, var(--hd-bg));
  font-size: 16px;
  line-height: 1.65;
}

article :deep(h2) {
  margin: 40px 0 12px;
  font-family: var(--font-display);
  font-size: 24px;
  font-weight: 700;
  letter-spacing: -0.01em;
  color: var(--hd-text);
}

article :deep(p),
article :deep(ul) {
  margin: 0 0 12px;
}

article :deep(ul) {
  padding-left: 20px;
  list-style: disc;
}

article :deep(li) {
  margin-bottom: 6px;
}

article :deep(strong) {
  color: var(--hd-text);
  font-weight: 600;
}

article :deep(a) {
  color: var(--pal-green-4);
  text-decoration: underline;
  text-underline-offset: 3px;
}

article :deep(blockquote) {
  margin: 28px 0 0;
  padding: 18px 20px;
  border: 1px solid var(--hd-panel-line);
  border-radius: 14px;
  background: var(--hd-panel);
  color: var(--hd-text);
  font-size: 17px;
  line-height: 1.55;
}

article :deep(blockquote p) {
  margin: 0;
}
</style>
