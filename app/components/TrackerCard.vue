<script setup lang="ts">
import type { PaletteId } from '#design/utils/palettes'

defineProps<{
  name: string
  text: string
  palette: PaletteId
  levels: number[]
}>()
</script>

<template>
  <article class="flex flex-col gap-3.5 rounded-2xl border border-panel-line bg-panel p-5.5">
    <h3 class="flex items-center gap-2.5 font-display text-xl font-bold">
      <span
        aria-hidden="true"
        class="size-3.5 rounded-sm"
        :style="{ background: `var(--pal-${palette}-4)` }"
      />
      {{ name }}
    </h3>
    <HeatmapTiles
      :levels="levels"
      :palette="palette"
      aria-hidden="true"
    />
    <p class="text-[15px] leading-normal text-fg-muted">
      {{ text }}
    </p>
  </article>
</template>
