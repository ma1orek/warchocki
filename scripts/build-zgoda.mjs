// Składa public/zgoda.js (okno zgody na Google Analytics) ze źródła i tekstów w 54 językach. Uruchamia go `npm run build`.
// Teksty: scripts/lang/zgoda.json, kod -> [pytanie, „Zgadzam się”, „Odrzucam”, polityka prywatności, ustawienia cookies].
import { readFileSync, writeFileSync } from 'node:fs'
import { LANGS } from './lang/langs.mjs'

const read = (f) => readFileSync(new URL(f, import.meta.url), 'utf8')
const texts = JSON.parse(read('./lang/zgoda.json'))
for (const { code } of LANGS) {
  const t = texts[code]
  if (!Array.isArray(t) || t.length !== 5 || t.some((x) => !x)) throw new Error(`zgoda: brak tekstów dla ${code}`)
  if (/[\u2013\u2014]/.test(t.join(''))) throw new Error(`zgoda: długi myślnik w ${code}`)
}
writeFileSync(new URL('../public/zgoda.js', import.meta.url), read('./zgoda.src.js').replaceAll('\r\n', '\n').replace('__TEKSTY__', () => JSON.stringify(texts)))
console.log(`zgoda.js: ${Object.keys(texts).length} języków`)
