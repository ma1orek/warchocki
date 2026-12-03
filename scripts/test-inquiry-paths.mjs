import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { LANG_CODES } from './lang/langs.mjs'

// Run after prerender to cover the HTML published for both React and static pages.
const readPage = path => readFileSync(new URL('../dist/' + path + '.html', import.meta.url), 'utf8')
const hasLink = (html, href) => html.includes(`href="${href.replaceAll('&','&amp;')}"`)
const brief = (code, service) => `https://merarobotics.com/${code}/start?service=${service}&utm_source=warchocki.pl&utm_medium=referral#brief`

test('company and app links keep the language on product pages and reports', () => {
  for (const code of LANG_CODES) {
    const prefix = code === 'pl' ? '' : code + '/'
    const app = 'https://merarobotics.com/' + prefix + 'aplikacja/'
    const home = 'https://merarobotics.com/' + (code === 'en' ? '' : code)
    for (const page of ['produkty/koncentrat-cola', 'raport-dino']) {
      const html = readPage(prefix + page)
      assert.ok(hasLink(html, app), code + ' ' + page + ' MERA OS')
      assert.ok(hasLink(html, home), code + ' ' + page + ' MERA Robotics')
      if (code !== 'pl') assert.ok(!hasLink(html, 'https://merarobotics.com/aplikacja/'), code + ' ' + page + ' Polish app')
    }
  }
})

test('campaign and event pages point to their own briefs in every published language', () => {
  for (const code of LANG_CODES.filter(code => code !== 'pl')) {
    const cooperation = readPage(code + '/wspolpraca')
    assert.ok(hasLink(cooperation, brief(code, 'campaign')), code + ' campaign')
    assert.ok(hasLink(cooperation, brief(code, 'media')), code + ' press')
    for (const [page, service] of [['promocja-social-media', 'campaign'], ['raport-dino', 'campaign'], ['wynajem-edwarda', 'events'], ['wynajem-robotow', 'events']]) {
      assert.ok(hasLink(readPage(code + '/' + page), brief(code, service)), code + '/' + page)
    }
  }
})

test('Polish leads use the existing form and generic English enquiries retain a choice of services', () => {
  assert.ok(hasLink(readPage('promocja-social-media'), '/wspolpraca?typ=reklama'))
  assert.ok(hasLink(readPage('wynajem-edwarda'), '/wspolpraca?typ=eventy'))
  assert.ok(hasLink(readPage('en'), '/en/wspolpraca'))
  assert.ok(hasLink(readPage('en/campaign-evidence'), brief('en', 'campaign')))
})
