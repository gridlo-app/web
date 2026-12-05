<script setup lang="ts">
defineProps<{
  hex: string
}>()
</script>

<template>
  <span class="inline-flex items-center gap-2.5 font-mono text-[13px] whitespace-nowrap text-fg-muted">
    <span
      class="size-5 shrink-0 rounded-md border border-btn-line"
      :style="{ background: hex }"
    />
    {{ hex }}
  </span>
</template>
