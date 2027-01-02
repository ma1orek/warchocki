// Zgoda na Google Analytics i polityka prywatności w gotowym buildzie (dist). Uruchamia go `npm run build`.
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { LANGS } from './lang/langs.mjs'

const dist = new URL('../dist/', import.meta.url)
const read = (f) => readFileSync(new URL(f, dist), 'utf8')
const files = readdirSync(dist, { recursive: true }).map((f) => String(f).replaceAll('\\', '/')).filter((f) => f.endsWith('.html'))

test('żadna strona nie ładuje Google Analytics sama; pomiar startuje tylko w zgoda.js', () => {
  assert.ok(files.length > 1000)
  for (const f of files) assert.doesNotMatch(read(f), /googletagmanager\.com|gtag\(/, f)
  const js = read('zgoda.js')
  assert.match(js, /if \(c === 'granted'\)/)
  assert.ok(!js.includes('__TEKSTY__'))
})

test('okno zgody jest na stronach React i w każdym języku, razem z linkiem do polityki i ustawieniami', () => {
  for (const { code } of LANGS) {
    const html = read(code === 'pl' ? 'index.html' : code === 'en' ? 'en.html' : `${code}/index.html`)
    assert.match(html, /<script defer src="\/zgoda\.js"><\/script>/, code)
    assert.match(html, /data-zgoda/, code)
    assert.ok(html.includes(code === 'pl' ? 'href="/polityka-prywatnosci"' : 'href="/en/privacy-policy"'), code)
  }
})

test('polityka prywatności: administrator, zgoda, prawa; formularz wskazuje administratora', () => {
  const pl = read('polityka-prywatnosci.html'), en = read('en/privacy-policy.html')
  for (const s of ['MERA ROBOTICS sp. z o.o.', '0001266221', '5223384081', '_ga_5WJ0SLHCZV', 'warchocki_zgoda', 'uodo.gov.pl', 'contact@merarobotics.com']) { assert.ok(pl.includes(s), s); assert.ok(en.includes(s), s) }
  const form = read('wspolpraca.html')
  assert.ok(form.includes('Administratorem danych jest MERA ROBOTICS sp. z o.o.') && form.includes('/polityka-prywatnosci#formularz'))
})
