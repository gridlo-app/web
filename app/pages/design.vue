<script setup lang="ts">
import { LIGHT_PALETTES, PALETTES, PALETTE_IDS } from '#design/utils/palettes'

const { t, locale } = useI18n()

usePageMeta(() => t('meta.design.title'), () => t('meta.design.description'))

const colorToken = (name: string) => COLOR_TOKENS.find(token => token.name === name)!
const pageBg = colorToken('--hd-bg')
const pageText = colorToken('--hd-text')
const emptyTile = colorToken('--hd-empty')

const palettes = PALETTE_IDS.map(id => ({
  id,
  dark: [emptyTile.dark, ...PALETTES[id]],
  light: [emptyTile.light, ...LIGHT_PALETTES[id]]
}))

const modes = ['dark', 'light'] as const

const sampleTracker = TRACKERS[0]!
const sampleCount = computed(() => t('design.components.cardCount', {
  count: new Intl.NumberFormat(locale.value === 'pl' ? 'pl-PL' : 'en-US').format(3017)
}))
const demoSwitch = ref(true)
</script>

<template>
  <div class="flex min-h-dvh flex-col">
    <SiteHeader />
    <main class="mx-auto w-full max-w-280 grow px-5 pt-14 pb-20 sm:pt-20 sm:pb-24">
      <div class="flex max-w-180 flex-col gap-4">
        <h1 class="font-display text-[40px] leading-[1.05] font-bold tracking-tight sm:text-[52px]">
          {{ t('design.heading') }}
        </h1>
        <p class="text-base/relaxed text-fg-muted sm:text-[19px]">
          {{ t('design.lead') }}
        </p>
        <UButton
          :to="DESIGN_REPO_URL"
          target="_blank"
          :label="t('design.repo')"
          icon="i-tabler-brand-github"
          variant="outline"
          color="neutral"
          class="self-start"
        />
      </div>

      <section class="mt-16 border-t border-panel-line pt-12 sm:mt-20">
        <SectionIntro
          :title="t('design.logo.title')"
          :lead="t('design.logo.lead')"
        />
        <div class="grid gap-6 md:grid-cols-2">
          <figure class="flex flex-col gap-3">
            <div class="flex flex-wrap items-center justify-center gap-10 rounded-2xl border border-panel-line bg-panel px-6 py-10">
              <GridloMark :size="88" />
              <GridloLogo :size="36" />
              <GridloLogo
                :size="72"
                stacked
              />
            </div>
            <figcaption class="text-sm text-fg-muted">
              {{ t('design.logo.dark') }}
            </figcaption>
          </figure>
          <figure class="flex flex-col gap-3">
            <div
              class="flex flex-wrap items-center justify-center gap-10 rounded-2xl border border-panel-line px-6 py-10"
              :style="{ 'background': pageBg.light, '--hd-empty': emptyTile.light }"
            >
              <GridloMark :size="88" />
              <GridloLogo
                :size="36"
                :style="{ color: pageText.light }"
              />
              <GridloLogo
                :size="72"
                stacked
                :style="{ color: pageText.light }"
              />
            </div>
            <figcaption class="text-sm text-fg-muted">
              {{ t('design.logo.light') }}
            </figcaption>
          </figure>
        </div>

        <div class="mt-10 grid gap-10 md:grid-cols-2">
          <div>
            <h3 class="font-display text-[22px] font-bold">
              {{ t('design.logo.minTitle') }}
            </h3>
            <div class="mt-4 flex items-end gap-8">
              <div class="flex flex-col items-start gap-2">
                <GridloMark :size="16" />
                <span class="text-[13px] text-fg-muted">{{ t('design.logo.minMark') }}</span>
              </div>
              <div class="flex flex-col items-start gap-2">
                <GridloLogo :size="18" />
                <span class="text-[13px] text-fg-muted">{{ t('design.logo.minLogo') }}</span>
              </div>
            </div>
          </div>
          <div>
            <h3 class="font-display text-[22px] font-bold">
              {{ t('design.logo.downloads') }}
            </h3>
            <ul class="mt-4 flex flex-wrap gap-2">
              <li
                v-for="brandFile in BRAND_FILES"
                :key="brandFile.file"
              >
                <UButton
                  :to="brandFile.href"
                  target="_blank"
                  :label="brandFile.file"
                  icon="i-tabler-download"
                  variant="soft"
                  color="neutral"
                  size="sm"
                />
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section class="mt-16 border-t border-panel-line pt-12 sm:mt-20">
        <SectionIntro
          :title="t('design.colors.title')"
          :lead="t('design.colors.lead')"
        />

        <h3 class="font-display text-[22px] font-bold">
          {{ t('design.colors.palettes') }}
        </h3>
        <div
          v-for="mode in modes"
          :key="mode"
          class="mt-5"
        >
          <p class="mb-3 text-sm font-medium text-fg-muted">
            {{ t(`design.colors.${mode}`) }}
          </p>
          <div class="overflow-x-auto rounded-2xl border border-panel-line">
            <table class="w-full text-left text-sm">
              <thead class="bg-panel text-fg-muted">
                <tr>
                  <th class="px-4 py-3 font-medium">
                    {{ t('design.colors.palette') }}
                  </th>
                  <th
                    v-for="level in 5"
                    :key="level"
                    class="px-4 py-3 font-medium"
                  >
                    {{ t('design.colors.level', { level: level - 1 }) }}
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="palette in palettes"
                  :key="palette.id"
                  class="border-t border-panel-line"
                >
                  <td class="px-4 py-2.5 font-mono text-[13px]">
                    {{ palette.id }}
                  </td>
                  <td
                    v-for="(hex, level) in palette[mode]"
                    :key="level"
                    class="px-4 py-2.5"
                  >
                    <ColorValue :hex="hex" />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <h3 class="mt-12 font-display text-[22px] font-bold">
          {{ t('design.colors.ui') }}
        </h3>
        <div class="mt-5 overflow-x-auto rounded-2xl border border-panel-line">
          <table class="w-full text-left text-sm">
            <thead class="bg-panel text-fg-muted">
              <tr>
                <th class="px-4 py-3 font-medium">
                  {{ t('design.colors.token') }}
                </th>
                <th
                  v-for="mode in modes"
                  :key="mode"
                  class="px-4 py-3 font-medium"
                >
                  {{ t(`design.colors.${mode}`) }}
                </th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="token in COLOR_TOKENS"
                :key="token.name"
                class="border-t border-panel-line"
              >
                <td class="px-4 py-2.5 font-mono text-[13px]">
                  {{ token.name }}
                </td>
                <td
                  v-for="mode in modes"
                  :key="mode"
                  class="px-4 py-2.5"
                >
                  <ColorValue :hex="token[mode]" />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="mt-16 border-t border-panel-line pt-12 sm:mt-20">
        <SectionIntro
          :title="t('design.type.title')"
          :lead="t('design.type.lead')"
        />
        <div class="grid gap-6 md:grid-cols-2">
          <div class="rounded-2xl border border-panel-line bg-panel p-6">
            <p class="font-display text-5xl font-bold">
              Space Grotesk
            </p>
            <p class="mt-2 text-sm text-fg-muted">
              {{ t('design.type.display') }}
            </p>
          </div>
          <div class="rounded-2xl border border-panel-line bg-panel p-6">
            <p class="text-5xl font-semibold">
              Inter
            </p>
            <p class="mt-2 text-sm text-fg-muted">
              {{ t('design.type.body') }}
            </p>
          </div>
        </div>
        <ul class="mt-10 flex flex-col">
          <li
            v-for="step in TYPE_SCALE"
            :key="`${step.font}-${step.size}`"
            class="flex items-baseline gap-6 border-t border-panel-line py-4"
          >
            <span class="w-24 shrink-0 font-mono text-[13px] text-fg-muted">{{ step.size }} px</span>
            <span
              class="min-w-0 leading-tight"
              :class="step.font === 'display' ? 'font-display tracking-tight' : 'font-sans'"
              :style="{ fontSize: `${step.size}px`, fontWeight: step.weight }"
            >{{ t('design.type.sample') }}</span>
          </li>
        </ul>
      </section>

      <section class="mt-16 border-t border-panel-line pt-12 sm:mt-20">
        <SectionIntro
          :title="t('design.components.title')"
          :lead="t('design.components.lead')"
        />
        <div class="grid gap-6 lg:grid-cols-2">
          <div class="flex flex-col gap-5 rounded-2xl border border-panel-line bg-panel p-6">
            <h3 class="font-display text-xl font-bold">
              {{ t('design.components.buttons') }}
            </h3>
            <div class="flex flex-wrap items-center gap-3">
              <UButton :label="t('design.components.primary')" />
              <UButton
                :label="t('design.components.secondary')"
                variant="outline"
                color="neutral"
              />
              <UButton
                :label="t('design.components.ghost')"
                variant="ghost"
                color="neutral"
              />
              <UButton
                icon="i-tabler-share-2"
                variant="outline"
                color="neutral"
                :aria-label="t('design.components.iconOnly')"
              />
            </div>
            <USwitch
              v-model="demoSwitch"
              :label="t('design.components.switch')"
            />
          </div>
          <div class="flex flex-col gap-5 rounded-2xl border border-panel-line bg-panel p-6">
            <h3 class="font-display text-xl font-bold">
              {{ t('design.components.tiles') }}
            </h3>
            <HeatmapTiles
              :levels="[0, 1, 2, 3, 4]"
              palette="green"
              :rows="1"
              :gap="6"
              class="max-w-60"
              aria-hidden="true"
            />
            <p class="text-[15px] leading-normal text-fg-muted">
              {{ t('design.components.tilesText') }}
            </p>
          </div>
        </div>
        <h3 class="mt-10 mb-5 font-display text-xl font-bold">
          {{ t('design.components.card') }}
        </h3>
        <div class="max-w-110">
          <TrackerCard
            :name="t(`trackers.${sampleTracker.id}.name`)"
            :text="sampleCount"
            :palette="sampleTracker.palette"
            :levels="sampleTracker.levels"
          />
        </div>
      </section>
    </main>
    <SiteFooter />
  </div>
</template>
