<script setup lang="ts">
const { t, locale } = useI18n()
</script>

<template>
  <div class="relative w-[min(320px,80vw)] shrink-0 lg:mr-15">
    <div class="relative aspect-1/2 rounded-[52px] bg-linear-145 from-btn-line via-panel via-40% to-line p-1.25 shadow-[inset_0_0_0_1px_var(--hd-future-num),0_40px_100px_rgb(0_0_0/0.55),0_0_120px_color-mix(in_srgb,var(--pal-green-4)_12%,transparent)]">
      <img
        :src="`/images/hero-screen-${assetLocale(locale)}.webp`"
        :alt="t('hero.screenAlt')"
        width="620"
        height="1260"
        fetchpriority="high"
        class="size-full rounded-[46px] bg-page object-cover"
      >
    </div>

    <div class="absolute animate-[float_6s_ease-in-out_infinite] motion-reduce:animate-none top-17.5 -left-6 flex flex-col gap-0.5 rounded-2xl border border-white/8 bg-panel/80 px-4 py-3 shadow-[0_16px_40px_rgb(0_0_0/0.45)] backdrop-blur-md sm:right-[calc(100%-1rem)] sm:left-auto">
      <span class="text-xs text-fg-muted">{{ t('hero.longestStreak') }}</span>
      <span class="font-display text-2xl font-bold text-(--pal-green-4)">{{ t('hero.longestStreakValue') }}</span>
    </div>

    <div class="absolute animate-[float_6s_ease-in-out_-3s_infinite] motion-reduce:animate-none top-[78%] -right-6 flex items-center gap-2.5 rounded-2xl border border-white/8 bg-panel/80 px-4 py-3 shadow-[0_16px_40px_rgb(0_0_0/0.45)] backdrop-blur-md sm:-right-30 lg:-right-10 xl:-right-30">
      <HeatmapTiles
        :levels="STEPS_WEEK"
        palette="blue"
        :rows="1"
        class="w-18.5"
        aria-hidden="true"
      />
      <span class="flex flex-col">
        <span class="text-xs text-fg-muted">{{ t('hero.stepsWeek') }}</span>
        <span class="text-[15px] font-semibold">{{ t('hero.stepsWeekValue') }}</span>
      </span>
    </div>
  </div>
</template>
