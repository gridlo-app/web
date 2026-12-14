<script setup lang="ts">
defineProps<{
  menu?: boolean
}>()

const { locale, locales, t } = useI18n()
const switchLocalePath = useSwitchLocalePath()

const menuItems = computed(() => locales.value.map(item => ({
  label: item.name,
  to: switchLocalePath(item.code),
  active: item.code === locale.value,
  lang: item.code
})))
</script>

<template>
  <UDropdownMenu
    v-if="menu"
    :items="menuItems"
    :content="{ align: 'end' }"
  >
    <button
      type="button"
      :aria-label="t('nav.language')"
      class="inline-flex items-center gap-1 text-[13px] font-semibold tracking-wide text-fg"
    >
      {{ locale.toUpperCase() }}
      <UIcon
        name="i-tabler-chevron-down"
        class="size-3.5 text-fg-muted"
      />
    </button>
  </UDropdownMenu>

  <nav
    v-else
    :aria-label="t('nav.language')"
    class="inline-flex flex-wrap items-center gap-1.5 text-[13px] tracking-wide"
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
