import { marked } from 'marked'

// Legal pages are Markdown (content/<locale>/<page>.md), turned into HTML at build time: no Markdown parser in the bundle.
function markdownPages() {
  return {
    name: 'gridlo-markdown',
    enforce: 'pre' as const,
    transform(code: string, id: string) {
      if (!id.endsWith('.md')) return
      const [, front = '', body = code] = code.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/) ?? []
      const meta = Object.fromEntries(front.split('\n').filter(Boolean).map((line) => {
        const at = line.indexOf(':')
        return [line.slice(0, at).trim(), line.slice(at + 1).trim()]
      }))
      return { code: `export default ${JSON.stringify({ meta, html: marked.parse(body, { async: false }) })}`, map: null }
    }
  }
}

export default defineNuxtConfig({
  // Design system (colours, fonts, palettes, icons, logo). Locally GRIDLO_DESIGN=../design, in CI the main branch.
  // Its dependencies are in this package.json: `install: true` runs pnpm in the layer without its pnpm-workspace.yaml,
  // and pnpm 12 then stops on the blocked build scripts (ERR_PNPM_IGNORED_BUILDS).
  extends: [process.env.GRIDLO_DESIGN || 'github:gridlo-app/design#main'],

  modules: [
    '@nuxt/eslint',
    '@nuxtjs/i18n'
  ],

  devtools: {
    enabled: true
  },

  app: {
    head: {
      htmlAttrs: { class: 'dark' },
      meta: [
        { name: 'theme-color', content: '#0e1013' },
        { property: 'og:site_name', content: 'gridlo.app' },
        { property: 'og:type', content: 'website' },
        { name: 'twitter:card', content: 'summary_large_image' }
      ]
    }
  },

  css: ['~/assets/css/main.css'],

  ui: {
    // Spec: dark only in 1.0 (class="dark" above) and nothing kept in localStorage, so no colour mode module.
    colorMode: false,
    eslint: {
      rules: {
        'no-unknown-classes': 'error',
        'no-conflicting-classes': 'error',
        'no-palette-colors': 'error'
      }
    }
  },

  compatibilityDate: '2026-06-30',

  nitro: {
    prerender: {
      crawlLinks: true,
      routes: [
        ...['', '/pl', '/de', '/es', '/fr', '/ja'].flatMap(prefix => [prefix || '/', `${prefix}/privacy`, `${prefix}/support`, `${prefix}/design`]),
        '/404',
        '/sitemap.xml'
      ]
    }
  },

  vite: {
    plugins: [markdownPages()]
  },

  hooks: {
    // GitHub Pages serves /404.html for unknown paths: write the rendered error page there instead of failing.
    // Plain HTML without Nuxt's scripts: hydrated at another URL, the app would navigate to the missing /404.
    'nitro:init'(nitro) {
      nitro.hooks.hook('prerender:generate', (route) => {
        if (route.route !== '/404') return
        route.fileName = '/404.html'
        route.contents = route.contents
          ?.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '')
          .replace(/<link rel="(modulepreload|prefetch|preload)"[^>]*>/g, '')
        delete route.error
      })
    }
  },

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  },

  // Spec "Języki": EN under /, the others under /<code>, no redirect by browser language.
  i18n: {
    baseUrl: 'https://gridlo.app',
    strategy: 'prefix_except_default',
    defaultLocale: 'en',
    locales: [
      { code: 'en', language: 'en-US', name: 'English', file: 'en.json' },
      { code: 'pl', language: 'pl-PL', name: 'Polski', file: 'pl.json' },
      { code: 'de', language: 'de-DE', name: 'Deutsch', file: 'de.json' },
      { code: 'es', language: 'es-ES', name: 'Español', file: 'es.json' },
      { code: 'fr', language: 'fr-FR', name: 'Français', file: 'fr.json' },
      { code: 'ja', language: 'ja-JP', name: '日本語', file: 'ja.json' }
    ],
    detectBrowserLanguage: false
  },

  icon: {
    clientBundle: {
      scan: true
    }
  }
})
