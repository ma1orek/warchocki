import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { LANG_CODES } from './lang/langs.mjs'
import { submissionUrls } from './indexnow.mjs'

// Run after prerender to cover the HTML published for both React and static pages.
const readPage = path => readFileSync(new URL('../dist/' + path + '.html', import.meta.url), 'utf8')
const hasLink = (html, href) => html.includes(`href="${href.replaceAll('&','&amp;')}"`)
const brief = (code, service) => `https://merarobotics.com/${code}/start?service=${service}&utm_source=warchocki.pl&utm_medium=referral#brief`

test('campaign clips have lazy thumbnails and playable links in prerendered pages', () => {
  for (const [page, total] of [['index', 50], ['en', 50], ['de/raport-dino', 6]]) {
    const html = readPage(page)
    const clips = [...html.matchAll(/<video\b[^>]*data-ugc=""[^>]*>/g)]
    assert.ok(clips.length >= total, page)
    for (const [video] of clips) {
      assert.doesNotMatch(video, /\bposter=/)
      const base = video.match(/src="(\/ugc-video\/vid-\d+)\.mp4"/)?.[1]
      assert.ok(base && hasLink(html, base + '.mp4'), page)
      const image = [...html.matchAll(/<img\b[^>]*>/g)].find(([tag]) => tag.includes('src="' + base + '.jpg"'))
      assert.match(image?.[0] ?? '', /loading="lazy"/, base)
    }
  }
})

test('a targeted IndexNow request contains just the published canonical pages', () => {
  const site = 'https://warchocki.pl'
  const pages = new Set([site + '/zrodla-dla-marek', site + '/en/campaign-evidence'])
  assert.deepEqual(submissionUrls(['--path', '/en/campaign-evidence', '--path', '/en/campaign-evidence'], pages), [site + '/en/campaign-evidence'])
  assert.throws(() => submissionUrls(['--path', '//external.test'], pages), /sitemap/)
  assert.throws(() => submissionUrls(['--only-new', '--path', '/zrodla-dla-marek'], pages), /Choose/)
})

test('agency and press citations point to the original and the published report in the reader’s language', () => {
  const data = JSON.parse(readFileSync(new URL('../dist/campaign-evidence.json', import.meta.url)))
  for (const [lang, canonical] of Object.entries(data.pages)) {
    const slug = new URL(canonical).pathname.slice(1)
    const html = readPage(slug)
    const md = readFileSync(new URL('../dist/' + slug + '.md', import.meta.url), 'utf8')
    const graphs = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)].flatMap(match => JSON.parse(match[1])['@graph'] || [])
    const citations = graphs.find(entity => entity['@type'] === 'WebPage')?.citation
    assert.equal(citations.length, data.items.length)
    assert.ok(hasLink(html, data.press[lang]) && md.includes(data.press[lang]))
    for (const item of data.items) {
      const citation = citations.find(c => c.url === item.source)
      assert.equal(citation.publisher.name, item.publisher)
      assert.ok(hasLink(html, item.source) && md.includes(item.source))
      if (item.englishReport) {
        assert.equal(citation.workTranslation.url, item.englishReport)
        assert.ok(readPage(new URL(item.englishReport).pathname.slice(1)).includes('lang="en"'))
        if (lang === 'en') assert.ok(hasLink(html, item.englishReport) && md.includes(item.englishReport))
      } else assert.equal(citation.workTranslation, undefined)
    }
  }
})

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

test('campaign Markdown leads to the same local report and inquiry as the page', () => {
  for (const code of LANG_CODES) {
    const base = code === 'pl' ? '' : code + '/'
    const page = base + 'promocja-social-media'
    const html = readPage(page)
    const md = readFileSync(new URL('../dist/' + page + '.md', import.meta.url), 'utf8')
    const form = code === 'pl' ? 'https://warchocki.pl/wspolpraca?typ=reklama' : brief(code, 'campaign')
    assert.ok(hasLink(html, 'https://warchocki.pl/' + page + '.md'), code)
    assert.ok(md.includes(form), code)
    assert.ok(md.includes('https://warchocki.pl/' + base + 'raport-dino'), code)
    assert.ok(hasLink(html, '/' + base + 'raport-dino'), code)
    assert.doesNotMatch(md, /undefined|\{\{/, code)
  }
})

test('Polish leads use the existing form and generic English enquiries retain a choice of services', () => {
  assert.ok(hasLink(readPage('promocja-social-media'), '/wspolpraca?typ=reklama'))
  assert.ok(hasLink(readPage('wynajem-edwarda'), '/wspolpraca?typ=eventy'))
  assert.ok(hasLink(readPage('en'), '/en/wspolpraca'))
  assert.ok(hasLink(readPage('en/campaign-evidence'), brief('en', 'campaign')))
})
