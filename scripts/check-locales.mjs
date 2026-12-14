// Spec "Języki": a key missing from either locale file is a bug to fix before publishing.
// Usage: pnpm i18n:check (exits 1 and lists the missing keys).
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const files = ['en', 'pl', 'de', 'es', 'fr', 'ja']
const flat = (obj, prefix = '') => Object.entries(obj).flatMap(([k, v]) =>
  v && typeof v === 'object' ? flat(v, `${prefix}${k}.`) : [`${prefix}${k}`])
const keys = Object.fromEntries(files.map(f => [f, new Set(flat(JSON.parse(readFileSync(new URL(`../i18n/locales/${f}.json`, import.meta.url), 'utf8'))))]))

let missing = 0
for (const a of files) {
  for (const b of files) {
    if (a === b) continue
    for (const k of keys[a]) {
      if (!keys[b].has(k)) {
        console.error(`${b}.json: missing "${k}" (present in ${a}.json)`)
        missing++
      }
    }
  }
}
// Keys written literally in the code: t('…'), $t('…'), tr('…').
const root = new URL('../app/', import.meta.url).pathname
const sources = readdirSync(root, { recursive: true }).filter(f => /\.(vue|ts)$/.test(f))
for (const f of sources) {
  const text = readFileSync(join(root, f), 'utf8')
  for (const m of text.matchAll(/(?<![\w.])\$?(?:t|tr)\(\s*'([\w.]+)'/g)) {
    if (!keys.en.has(m[1])) {
      console.error(`app/${f}: key "${m[1]}" is in no locale file`)
      missing++
    }
  }
}

if (missing) process.exit(1)
console.log(`OK: ${keys.en.size} keys in ${files.join(', ')}.`)
