<script setup lang="ts">
defineProps<{
  title: string
  lead: string
}>()
</script>

<template>
  <div class="mb-12 flex max-w-180 flex-col gap-3">
    <h2 class="font-display text-[30px] leading-[1.1] font-bold tracking-tight sm:text-[44px]">
      {{ title }}
    </h2>
    <p class="text-base/relaxed text-fg-muted sm:text-[19px]">
      {{ lead }}
    </p>
  </div>
</template>
