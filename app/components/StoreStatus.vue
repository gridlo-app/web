<script setup lang="ts">
const { t } = useI18n()
const { stores } = useAppConfig()

const label = computed(() => {
  if (!stores.ios && !stores.android) return t('stores.comingSoon')
  if (!stores.ios) return t('stores.comingSoonIos')
  if (!stores.android) return t('stores.comingSoonAndroid')
  return null
})
</script>

<template>
  <div
    v-if="label"
    class="inline-flex items-center gap-2 self-start rounded-full border border-panel-line px-3 py-1.5 text-[13px] text-fg-muted"
  >
    <span
      aria-hidden="true"
      class="size-2 rounded-[2px] bg-(--pal-green-4)"
    />
    {{ label }}
  </div>
</template>
