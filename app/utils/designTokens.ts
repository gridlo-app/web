import css from '#design/assets/css/main.css?raw'

export interface ColorToken {
  name: string
  light: string
  dark: string
}

function tokensIn(selector: string): Map<string, string> {
  const blocks = css.split(`${selector} {`).slice(1).map(rest => rest.slice(0, rest.indexOf('}')))
  return new Map(blocks.flatMap(block => [...block.matchAll(/--(hd-[\w-]+):\s*(#[\da-f]+);/gi)].map(m => [m[1]!, m[2]!])))
}

/** UI colour tokens of both modes, read from the design layer's stylesheet at build time. */
export const COLOR_TOKENS: ColorToken[] = (() => {
  const light = tokensIn(':root')
  const dark = tokensIn('.dark')
  return [...light].map(([name, value]) => ({ name: `--${name}`, light: value, dark: dark.get(name) ?? value }))
})()

export const BRAND_FILES = ['mark-dark.svg', 'mark-light.svg', 'favicon.svg', 'icon.svg', 'icon-1024.png']
  .map(file => ({ file, href: `https://github.com/gridlo-app/design/raw/main/brand/${file}` }))

export const DESIGN_REPO_URL = 'https://github.com/gridlo-app/design'

export const TYPE_SCALE = [
  { font: 'display', size: 76, weight: 700 },
  { font: 'display', size: 52, weight: 700 },
  { font: 'display', size: 44, weight: 700 },
  { font: 'display', size: 30, weight: 700 },
  { font: 'display', size: 22, weight: 700 },
  { font: 'sans', size: 19, weight: 400 },
  { font: 'sans', size: 17, weight: 400 },
  { font: 'sans', size: 15, weight: 400 },
  { font: 'sans', size: 13, weight: 500 }
] as const
