<script setup lang="ts">
const { t, locale } = useI18n()

usePageMeta(() => t('meta.home.title'), () => t('meta.home.description'))

const steps = [
  { id: 'connect', icon: 'i-tabler-plug' },
  { id: 'track', icon: 'i-tabler-hand-finger' },
  { id: 'share', icon: 'i-tabler-share-2' }
]

const promises = [
  { id: 'account', icon: 'i-tabler-user-off' },
  { id: 'phone', icon: 'i-tabler-device-mobile' },
  { id: 'readOnly', icon: 'i-tabler-lock' }
]
</script>

<template>
  <div>
    <SiteHeader home />

    <main>
      <section class="mx-auto flex max-w-280 flex-col items-center gap-12 px-5 pt-10 pb-16 lg:flex-row lg:justify-between lg:gap-10 xl:gap-16 lg:pt-18 lg:pb-28">
        <div class="flex max-w-150 flex-col gap-5 lg:gap-7">
          <StoreStatus />
          <h1 class="font-display text-[44px] leading-[1.02] font-bold tracking-[-0.03em] sm:text-6xl lg:text-[64px] xl:text-[76px]">
            {{ t('hero.title1') }}<br>{{ t('hero.title2') }}<br>
            <span class="text-(--pal-green-4)">{{ t('hero.title3') }}<br>{{ t('hero.title4') }}</span>
          </h1>
          <p class="text-[17px] leading-[1.55] text-fg/85 lg:text-xl">
            {{ t('hero.lead') }}
          </p>
          <StoreBadges />
        </div>
        <HeroPhone />
      </section>

      <section class="border-t border-panel-line">
        <div class="mx-auto max-w-280 px-5 py-16 lg:py-28">
          <SectionIntro
            :title="t('trackers.title')"
            :lead="t('trackers.lead')"
          />
          <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <TrackerCard
              v-for="tracker in TRACKERS"
              :key="tracker.id"
              :name="t(`trackers.${tracker.id}.name`)"
              :text="t(`trackers.${tracker.id}.text`)"
              :palette="tracker.palette"
              :levels="tracker.levels"
            />
          </div>
        </div>
      </section>

      <section class="border-t border-panel-line">
        <div class="mx-auto max-w-280 px-5 py-16 lg:py-28">
          <SectionIntro
            :title="t('how.title')"
            :lead="t('how.lead')"
          />
          <ol class="grid gap-10 md:grid-cols-3 md:gap-12">
            <li
              v-for="step in steps"
              :key="step.id"
              class="flex flex-col gap-3"
            >
              <span class="flex size-12 items-center justify-center rounded-xl border border-panel-line bg-panel">
                <UIcon
                  :name="step.icon"
                  class="size-5.5"
                />
              </span>
              <h3 class="font-display text-[22px] font-bold">
                {{ t(`how.${step.id}.title`) }}
              </h3>
              <p class="leading-normal text-fg-muted">
                {{ t(`how.${step.id}.text`) }}
              </p>
            </li>
          </ol>
        </div>
      </section>

      <section class="border-t border-panel-line">
        <div class="mx-auto max-w-280 px-5 py-16 lg:py-28">
          <SectionIntro
            :title="t('shared.title')"
            :lead="t('shared.lead')"
          />
          <img
            :src="`/images/share-coding-wide-${assetLocale(locale)}.webp`"
            :alt="t('shared.cardAlt')"
            width="1920"
            height="782"
            loading="lazy"
            class="mx-auto w-full max-w-240 rounded-[14px] border border-panel-line shadow-[0_20px_60px_rgb(0_0_0/0.45)]"
          >
        </div>
      </section>

      <section class="border-t border-panel-line">
        <div class="mx-auto max-w-280 px-5 py-16 lg:py-28">
          <SectionIntro
            :title="t('private.title')"
            :lead="t('private.lead')"
          />
          <ul class="grid gap-8 md:grid-cols-3 md:gap-12">
            <li
              v-for="promise in promises"
              :key="promise.id"
              class="flex items-start gap-3.5"
            >
              <UIcon
                :name="promise.icon"
                class="size-6 shrink-0 text-(--pal-green-4)"
              />
              <div>
                <h3 class="text-[17px] font-semibold">
                  {{ t(`private.${promise.id}.title`) }}
                </h3>
                <p class="mt-1 text-[15px] leading-normal text-fg-muted">
                  {{ t(`private.${promise.id}.text`) }}
                </p>
              </div>
            </li>
          </ul>
        </div>
      </section>

      <section
        id="download"
        class="border-t border-panel-line"
      >
        <div class="mx-auto flex max-w-280 flex-col items-center gap-6 px-5 py-16 text-center lg:py-28">
          <GridloMark :size="76" />
          <h2 class="font-display text-[30px] font-bold tracking-tight sm:text-[44px]">
            {{ t('cta.title') }}
          </h2>
          <p class="text-base text-fg-muted sm:text-[19px]">
            {{ t('cta.lead') }}
          </p>
          <div class="flex flex-col items-center gap-4">
            <StoreStatus />
            <StoreBadges />
          </div>
        </div>
      </section>
    </main>

    <SiteFooter />
  </div>
</template>
