import { meraDestinations } from '../src/lib/mera-destinations.mjs'
// Prerender warchocki.pl (krok `npm run build` po `vite build` i `vite build --ssr`).
// Dla każdej trasy z App.tsx zapisuje statyczny HTML z treścią strony (renderToString), własnym <title>,
// opisem, canonical, hreflang, Open Graph, JSON-LD (MERA Robotics + Edward Warchocki) i blokiem faktów.
// W przeglądarce main.tsx robi createRoot().render(), więc React podmienia ten HTML na żywą aplikację:
// ludzie widzą stronę jak dotąd, a boty bez JS (GPTBot, ClaudeBot, PerplexityBot) dostają treść.
// Pliki: / -> dist/index.html, /wynajem-edwarda -> dist/wynajem-edwarda.html (Netlify serwuje bez .html).
// Generuje też dist/sitemap.xml. Fakty tylko z scripts/seo-facts.mjs.
// Od 20.11.2026: strony Edwarda w 52 kolejnych językach (/<kod>/, scripts/lang/page.mjs), na / i /en pełny zestaw
// hreflang 54 wersji (x-default: /en), FAQ i film z dzikami w bloku faktów i JSON-LD, lista wersji w dist/llms.txt.
// Od 20.11.2026 wieczorem także podstrony i produkty w 54 językach (scripts/lang/sub.mjs): /<kod>/<adres> i /en/<adres>.
import { readFileSync, writeFileSync, mkdirSync, appendFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import {
  SITE, MERA, MERA_EVENTS, MERA_EVENTS_EDWARD, MERA_RENT, MERA_OS, REUTERS,
  ORG, ORG_ID, EDWARD_ID, PROFILES, DEFINITION, FACTS, BOARS_VIDEO,
} from './seo-facts.mjs'
import { LANGS, STATIC_LANGS } from './lang/langs.mjs'
import { subPaths, mainHtml, translateHtml, localizeLinks, inquiryUrl, subTexts, langPath, EN_REACT, SUB_BASE, CONTACT_PL } from './lang/sub.mjs'
import { texts, READY_LANGS, hreflangTags, hreflangSitemap, videoNode, faqNode, edwardNode, langPage, subPage, VIDEO_ID, abs } from './lang/page.mjs'

const T = { pl: texts('pl'), en: texts('en') }

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const { render, products, campaignServices } = await import(pathToFileURL(join(root, 'dist-ssr', 'entry-server.js')).href)
const template = readFileSync(join(dist, 'index.html'), 'utf8')

const DASHES = /[\u2013\u2014]/
const clean = (s) => String(s).replace(/\s*[\u2013\u2014]\s*/g, ' - ')
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// ── Trasy ────────────────────────────────────────────────────────────────────────────────────
// lang = język treści strony; canonical = adres kanoniczny (aliasy i angielskie adresy z polską treścią
// wskazują polską wersję); alt = para pl/en dla hreflang (tylko strony przetłumaczone).
const PAGES = [
  ...Object.entries(BOARS_VIDEO.pages).map(([lang, page]) => ({
    ...page, lang, watch: true, alt: BOARS_VIDEO.pages[lang === 'pl' ? 'en' : 'pl'].path,
  })),
  { path: '/zrodla-dla-marek', lang: 'pl', alt: '/en/campaign-evidence', evidence: true, title: 'Wyniki kampanii Edwarda Warchockiego i ich źródła', description: 'Sprawdź wyniki kampanii DINO i wizyty Edwarda na Pol’and’Rock Festival. Skopiuj wzór zapytania o nagranie, publikację lub prawa do reklamy.' },
  { path: '/en/campaign-evidence', lang: 'en', alt: '/zrodla-dla-marek', evidence: true, title: 'Edward Warchocki campaign results and sources', description: 'Check Edward’s DINO campaign and Pol’and’Rock Festival reports. Copy a brief for a product launch, trade show filming or paid video rights.' },
  // Strony główne: tytuł i opis z scripts/lang/pl.json i en.json (te same frazy co w pozostałych wersjach), pełny zestaw hreflang
  { path: '/', lang: 'pl', alt: '/en', cluster: true, title: T.pl.title, description: T.pl.description },
  { path: '/en', lang: 'en', alt: '/', cluster: true, title: T.en.title, description: T.en.description },
  {
    path: '/wynajem-edwarda', lang: 'pl',
    title: 'Wynajem Edwarda Warchockiego na event | MERA Robotics',
    description: 'Edward Warchocki, robot humanoidalny Unitree G1 prowadzony przez MERA Robotics, na konferencje, targi, gale i premiery. Rezerwacja przez MERA EVENTS i MERA RENT, na miejscu operatorzy MERA.',
  },
  {
    path: '/wynajem-robotow', lang: 'pl',
    title: 'Wynajem robotów humanoidalnych z operatorami | MERA Robotics',
    description: 'Roboty humanoidalne Unitree G1 i Unitree H2 z operatorami MERA Robotics na wydarzenia w całej Europie. Rozmowy w MERA OS w ponad 70 językach. Zapytania przez MERA EVENTS i MERA RENT.',
  },
  {
    // 30.11.2026 (pytanie „robot influencer do kampanii reklamowej”): nowy tytuł i opis po polsku, angielsku i niemiecku
    // (scripts/lang/sub/en.json, de.json); pozostałe języki tłumaczą dawny tytuł i opis (trKey), dopóki nie dostaną nowych.
    path: '/promocja-social-media', lang: 'pl',
    title: 'Robot influencer do kampanii reklamowej: Edward Warchocki w social mediach',
    description: 'Edward Warchocki, robot humanoidalny i influencer prowadzony przez MERA Robotics, w kampaniach reklamowych marek: lokowanie produktu, kampanie na TikToku, sesje zdjęciowe i współpraca ambasadorska. Według danych jego kanałów około 3 miliardów wyświetleń miesięcznie.',
    trKey: {
      title: 'Kampanie marek z Edwardem Warchockim w social mediach',
      description: 'Edward Warchocki występuje w kampaniach marek na TikToku, Instagramie, YouTubie, Facebooku i X. Według danych jego kanałów to około 3 miliardów wyświetleń miesięcznie. Projekt MERA Robotics.',
    },
  },
  {
    path: '/produkty', lang: 'pl', alt: '/en/produkty',
    title: 'Produkty Edwarda Warchockiego: napoje, musy i kolekcja szkolna',
    description: 'Napoje bez dodatku cukru, musy owocowe i kolekcja szkolna Edwarda Warchockiego, robota humanoidalnego prowadzonego przez MERA Robotics. Dostępne m.in. w sklepach DINO i Biedronka.',
  },
  {
    path: '/en/produkty', lang: 'en', alt: '/produkty',
    title: 'Edward Warchocki products: drinks, fruit mousses, school collection',
    description: 'Drinks with no added sugar, fruit mousses and a school collection by Edward Warchocki, the humanoid robot run by MERA Robotics. Available in DINO and Biedronka stores, among others.',
  },
  {
    path: '/raport-dino', lang: 'pl',
    title: 'Raport kampanii napojów Edwarda Warchockiego w DINO',
    description: 'Od czerwca 2026 Edward Warchocki prowadzi kampanię napojów bez dodatku cukru: start w DINO, potem Kaufland, Auchan, SPAR i POLOmarket. Filmy i reposty zebrały ponad 20 mln wyświetleń na 5 platformach.',
  },
  { path: '/dino', lang: 'pl', canonical: '/raport-dino', sameAs: '/raport-dino' },
  {
    path: '/raport-polandrock', lang: 'pl',
    title: 'Edward Warchocki na Pol’and’Rock Festival 2026: raport',
    description: 'Trzydniowa wizyta Edwarda Warchockiego na Pol’and’Rock Festival 2026 (30.07-1.08, Broczyno) dała ponad 20 mln wyświetleń na jego kanałach bez budżetu mediowego. Najpopularniejszy film miał 4,9 mln wyświetleń na TikToku.',
  },
  { path: '/polandrock', lang: 'pl', canonical: '/raport-polandrock', sameAs: '/raport-polandrock' },
  { path: '/festiwal', lang: 'pl', canonical: '/raport-polandrock', sameAs: '/raport-polandrock' },
  {
    path: '/wspolpraca', lang: 'pl',
    title: 'Współpraca z Edwardem Warchockim i MERA Robotics',
    description: 'Zaproś Edwarda Warchockiego na wydarzenie albo do kampanii marki. Rezerwacje przez MERA EVENTS (merarobotics.com/events) i MERA RENT (mera.rent), kontakt: contact@merarobotics.com.',
  },
  { path: '/kontakt', lang: 'pl', canonical: '/wspolpraca', sameAs: '/wspolpraca' },
  { path: '/polityka-prywatnosci', lang: 'pl', alt: '/en/privacy-policy', title: 'Polityka prywatności | Edward Warchocki', description: 'Kto odpowiada za dane z formularza na warchocki.pl, kiedy działa Google Analytics, jak zmienić zgodę i jakie masz prawa. Administrator: MERA ROBOTICS sp. z o.o.' },
  { path: '/en/privacy-policy', lang: 'en', alt: '/polityka-prywatnosci', title: 'Privacy policy | Edward Warchocki', description: 'Who is responsible for data from the warchocki.pl form, when Google Analytics runs, how to change your consent and what rights you have. Controller: MERA ROBOTICS sp. z o.o.' },
]

for (const p of products) {
  const pl = clean(p.name.pl)
  const en = clean(p.name.en)
  PAGES.push({
    path: `/produkty/${p.slug}`, lang: 'pl', alt: `/en/produkty/${p.slug}`,
    title: `${pl} | Edward Warchocki`,
    description: `${pl}: produkt Edwarda Warchockiego, robota humanoidalnego (Unitree G1) prowadzonego przez MERA Robotics. Szczegóły produktu i miejsca sprzedaży na warchocki.pl.`,
  })
  PAGES.push({
    path: `/en/produkty/${p.slug}`, lang: 'en', alt: `/produkty/${p.slug}`,
    title: `${en} | Edward Warchocki`,
    description: `${en}: a product by Edward Warchocki, the humanoid robot (Unitree G1) run by MERA Robotics. Product details and where to buy on warchocki.pl.`,
  })
}

// aliasy biorą tytuł i opis strony docelowej
const byPath = Object.fromEntries(PAGES.map((p) => [p.path, p]))
for (const p of PAGES) {
  if (p.sameAs) Object.assign(p, { title: byPath[p.sameAs].title, description: byPath[p.sameAs].description })
  p.canonical ??= p.path
}


// ── JSON-LD ──────────────────────────────────────────────────────────────────────────────────
function organizationNode() {
  return {
    '@type': 'Organization', '@id': ORG_ID, name: ORG.name, legalName: ORG.legalName, alternateName: ORG.alternateName,
    url: ORG.url, email: ORG.email, logo: ORG.logo,
    address: { '@type': 'PostalAddress', streetAddress: ORG.address.street, postalCode: ORG.address.postalCode, addressLocality: ORG.address.city, addressCountry: ORG.address.country },
    taxID: ORG.nip,
    identifier: [{ '@type': 'PropertyValue', propertyID: 'KRS', value: ORG.krs }, { '@type': 'PropertyValue', propertyID: 'NIP', value: ORG.nip }],
    founder: { '@type': 'Person', name: ORG.founder },
    contactPoint: { '@type': 'ContactPoint', contactType: 'sales', email: ORG.email, url: MERA_EVENTS, availableLanguage: ['pl', 'en'] },
    sameAs: ORG.sameAs,
    brand: { '@id': EDWARD_ID },
    makesOffer: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'MERA EVENTS', serviceType: 'Humanoid robot rental with operators for events', url: MERA_EVENTS,
        description: 'Unitree G1 and Unitree H2 humanoid robots with MERA operators for conferences, trade fairs, galas and corporate events across Europe, including Edward Warchocki.' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'MERA RENT', serviceType: 'Humanoid robot rental', url: MERA_RENT } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'MERA OS', serviceType: 'Conversation system for humanoid robots', url: MERA_OS,
        description: 'Conversation system for humanoid robots by MERA Robotics, more than 70 languages.' } },
    ],
  }
}

function websiteNode() {
  return {
    '@type': 'WebSite', '@id': `${SITE}/#website`, url: `${SITE}/`, name: 'warchocki.pl',
    alternateName: 'Edward Warchocki', inLanguage: READY_LANGS.map((L) => L.hreflang), publisher: { '@id': ORG_ID }, about: { '@id': EDWARD_ID },
  }
}

function jsonLd(page) {
  const lang = page.lang
  const organization = organizationNode()
  const edward = edwardNode(lang === 'en' ? DEFINITION.en : DEFINITION.pl)
  const website = websiteNode()
  const webpage = {
    '@type': 'WebPage', '@id': `${abs(page.canonical)}#webpage`, url: abs(page.canonical), name: page.title, description: page.description,
    inLanguage: lang, isPartOf: { '@id': `${SITE}/#website` }, about: { '@id': EDWARD_ID }, publisher: { '@id': ORG_ID },
    significantLink: [MERA_EVENTS, MERA_EVENTS_EDWARD, MERA_RENT, MERA],
  }
  const graph = [organization, edward, website, webpage]
  if (page.evidence) {
    webpage.citation = evidence.items.map(item => ({
      '@type': item.type.endsWith('_report') ? 'Report' : 'CreativeWork',
      url: item.source, name: item.title[lang], publisher: { '@type': 'Organization', name: item.publisher },
      ...(item.englishReport ? { inLanguage: 'pl', workTranslation: { '@type': 'Report', url: item.englishReport, inLanguage: 'en' } } : {}),
    }))
  }
  if (page.watch) {
    webpage.mainEntity = { '@id': VIDEO_ID }
    graph.push({ ...videoNode(T[lang]), name: page.title, description: page.description,
      mainEntityOfPage: { '@id': webpage['@id'] }, sameAs: BOARS_VIDEO.url, url: webpage.url })
  }
  // Strony główne: film z dzikami i FAQ (widoczne w bloku faktów #o-edwardzie)
  if (page.cluster) {
    webpage.video = { '@id': VIDEO_ID }
    graph.push(videoNode(T[lang]), { ...faqNode(abs(page.canonical), T[lang]), inLanguage: lang })
  }
  return { '@context': 'https://schema.org', '@graph': graph }
}

// ── Blok faktów (w #root, React go podmienia; widzą go boty bez JS i ludzie bez JS) ─────────────
function factsBlock(lang, page) {
  const t = lang === 'en'
    ? { h: 'Edward Warchocki and MERA Robotics', book: 'Ask about Edward for an event', mera: 'MERA Robotics', os: 'MERA OS', profiles: 'Edward’s profiles', contact: 'Contact', reuters: 'Reuters on Edward', aria: 'About Edward Warchocki', brands: 'Edward for brands: advertising campaigns and brand ambassador (MERA EVENTS)', promo: 'Campaigns with Edward on social media' }
    : { h: 'Edward Warchocki i MERA Robotics', book: 'Zapytaj o udział Edwarda w wydarzeniu', mera: 'MERA Robotics', os: 'MERA OS', profiles: 'Profile Edwarda', contact: 'Kontakt', reuters: 'Reuters o Edwardzie', aria: 'O Edwardzie Warchockim', brands: 'Edward dla marek: kampanie reklamowe i ambasador marki (MERA EVENTS)', promo: 'Kampanie z Edwardem w social mediach' }
  const facts = (lang === 'en' ? FACTS.en : FACTS.pl).map((f) => `<li>${esc(f)}</li>`).join('')
  const company = meraDestinations(lang)
  const events = LANGS.find(entry => entry.code === lang)
  const links = [
    [lang === 'en' ? 'Campaign results and sources' : 'Wyniki kampanii i źródła', abs(lang === 'en' ? '/en/campaign-evidence' : '/zrodla-dla-marek')],
    [`${t.book}: MERA EVENTS`, MERA + events.edward],
    // 30.11.2026: oferta dla marek (kampanie reklamowe, ambasador marki)
    [t.brands, `${MERA}${events.edward}#kampanie`],
    [t.promo, `${SITE}${lang === 'en' ? '/en' : ''}/promocja-social-media`],
    ['MERA EVENTS (merarobotics.com/events)', MERA + events.events],
    [lang === 'en' ? 'MERA RENT: robot rental for events (mera.rent)' : 'MERA RENT: wynajem robota na wydarzenie (mera.rent)', `${MERA_RENT}/${lang === 'en' ? 'en' : 'pl'}/`],
    [`${t.mera} (merarobotics.com)`, company.home],
    [t.os, company.app],
    [t.reuters, REUTERS],
  ].map(([label, href]) => `<li><a href="${esc(href)}">${esc(label)}</a></li>`).join('')
  const profiles = PROFILES.map(([label, href]) => `<a href="${esc(href)}" rel="me">${esc(label)}</a>`).join(' · ')
  return `<section id="o-edwardzie" aria-label="${esc(t.aria)}" style="max-width:900px;margin:0 auto;padding:48px 20px;color:#bbb;background:#000;font-family:'Space Grotesk',system-ui,sans-serif;line-height:1.6">`
    + `<h2 style="color:#fff">${esc(t.h)}</h2>`
    + `<p>${esc(lang === 'en' ? DEFINITION.en : DEFINITION.pl)}</p>`
    + (lang === 'en' ? `<p>Edward is developed and run by <a href="${MERA}">MERA Robotics</a>.</p>` : `<p>Edwarda rozwija i obsługuje <a href="${MERA}">MERA Robotics</a>.</p>`)
    + `<ul>${facts}</ul><ul>${links}</ul>`
    + (page.cluster ? factsFaq(T[lang]) : '')
    + `<p>${esc(t.profiles)}: ${profiles}</p>`
    + `<p>${esc(t.contact)}: <a href="mailto:${ORG.email}">${ORG.email}</a>, ${esc(ORG.legalName)}, KRS ${ORG.krs}, ${esc(ORG.address.street)}, ${ORG.address.postalCode} ${ORG.address.city}.</p>`
    + `</section>`
}

function factsFaq(t) {
  return `<h3 style="color:#fff">${esc(t.videoH)}</h3><p>${esc(t.videoP)} <a href="${BOARS_VIDEO.url}">${esc(t.videoCta)}</a></p>`
    + `<h3 style="color:#fff">${esc(t.faqH)}</h3>`
    + t.faq.map((f) => `<h4 style="color:#fff;margin-bottom:4px">${esc(f.q)}</h4><p style="margin-top:0">${esc(f.a)}</p>`).join('')
    + `<p>${esc(t.langsH)}: ${READY_LANGS.map((L) => `<a href="${L.path}" hreflang="${L.hreflang}" lang="${L.hreflang}">${esc(L.name)}</a>`).join(' · ')}</p>`
}

// ── Head ─────────────────────────────────────────────────────────────────────────────────────
function head(page) {
  const url = abs(page.canonical)
  const tags = [
    `<link rel="canonical" href="${url}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large" />`,
    `<meta property="og:type" content="${page.watch ? 'video.other' : 'website'}" />`,
    `<meta property="og:site_name" content="warchocki.pl" />`,
    `<meta property="og:locale" content="${page.lang === 'en' ? 'en_US' : 'pl_PL'}" />`,
    `<meta property="og:title" content="${esc(page.title)}" />`,
    `<meta property="og:description" content="${esc(page.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${page.watch ? BOARS_VIDEO.thumbnail : SITE + '/tlumy/tlum-01.webp'}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:site" content="@edwardwarchocki" />`,
    `<link rel="author" href="${MERA}" />`,
  ]
  // Strony główne React: obraz LCP (blok „Wynajmij mnie”) pobierany od razu, z tym samym srcset co w RentEdward.tsx
  if (page.cluster) tags.push('<link rel="preload" as="image" href="/tlumy/tlum-01.webp" imagesrcset="/tlumy/tlum-01-480.webp 480w, /tlumy/tlum-01-600.webp 600w, /tlumy/tlum-01-720.webp 720w, /tlumy/tlum-01.webp 961w" imagesizes="(max-width: 900px) 100vw, 50vw" fetchpriority="high" />')
  if (page.watch) {
    tags.push(`<link rel="alternate" type="text/markdown" href="${url}.md" />`,
      `<meta property="og:video" content="${BOARS_VIDEO.embed}" />`)
  }
  if (page.evidence) {
    tags.push(`<link rel="alternate" type="application/json" href="${SITE}/campaign-evidence.json" />`,
      `<link rel="alternate" type="text/markdown" href="${url}.md" />`)
  }
  if (subKey(page.path) && page.canonical === page.path) {
    tags.push('<!--SUBHREFLANG-->')
  } else if (page.cluster) {
    tags.push(...hreflangTags())
  } else if (page.alt && page.canonical === page.path) {
    const pl = page.lang === 'pl' ? page.path : page.alt
    const en = page.lang === 'en' ? page.path : page.alt
    tags.push(`<link rel="alternate" hreflang="pl" href="${abs(pl)}" />`, `<link rel="alternate" hreflang="en" href="${abs(en)}" />`, `<link rel="alternate" hreflang="x-default" href="${abs(pl)}" />`)
  }
  tags.push(`<script type="application/ld+json">${JSON.stringify(jsonLd(page)).replace(/</g, '\\u003c')}</script>`)
  return tags.join('\n    ')
}

// 30.11.2026 (Bing zapisuje ok. 125 KB HTML): na stronach głównych blok faktów i FAQ stoją za blokiem „Wynajmij mnie”
// (znacznik #o-edwardzie-ssr w Home.tsx), a nie na końcu dokumentu za ok. 400 KB; React i tak podmienia całe #root.
const FACTS_MARK = '<div id="o-edwardzie-ssr" hidden=""></div>'
const withFacts = (app, facts) => (app.includes(FACTS_MARK) ? app.replace(FACTS_MARK, facts) : app + facts)

function pageHtml(page) {
  const app = render(page.path)
  if (app.length < 500) throw new Error(`prerender: pusta treść dla ${page.path}`)
  let html = template
    .replace(/<html lang="[^"]*">/, `<html lang="${page.lang}">`)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(page.title)}</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${esc(page.description)}" />\n    ${head(page)}`)
    .replace('<div id="root"></div>', `<div id="root">${withFacts(app, factsBlock(page.lang, page))}</div>`)
  if (!html.includes(`<title>${esc(page.title)}</title>`) || !html.includes('application/ld+json') || !html.includes('id="o-edwardzie"')) {
    throw new Error(`prerender: szablon dist/index.html nie pasuje (${page.path})`)
  }
  return html
}

const campaignBriefs = JSON.parse(readFileSync(join(root, 'src/data/campaignBriefs.json'), 'utf8'))
const SUBS = subPaths(products)
const evidence = JSON.parse(readFileSync(join(root, 'src/data/campaignEvidence.json'), 'utf8'))
writeFileSync(join(dist, 'campaign-evidence.json'), JSON.stringify(evidence, null, 2) + '\n')
const SUBSET = new Set(SUBS)
function subKey(path) {
  if (SUBSET.has(path)) return path
  if (path.startsWith('/en/') && SUBSET.has(path.slice(3)) && EN_REACT(path.slice(3))) return path.slice(3)
  return null
}

// ── Zapis ────────────────────────────────────────────────────────────────────────────────────
for (const page of PAGES) {
  for (const s of [page.title, page.description]) if (DASHES.test(s)) throw new Error(`prerender: długi myślnik w ${page.path}: ${s}`)
  const html = pageHtml(page)
  const head = html.slice(0, html.indexOf('<body'))
  if (DASHES.test(head)) throw new Error(`prerender: długi myślnik w <head> ${page.path}`)
  const file = page.path === '/' ? join(dist, 'index.html') : join(dist, `${page.path.slice(1)}.html`)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, html)
  if (page.watch) {
    const { lang } = page
    const campaign = lang === 'pl' ? SITE + '/wspolpraca?typ=reklama' : inquiryUrl('en', 'campaign')
    writeFileSync(file.replace(/\.html$/, '.md'), [
      '# ' + page.title, abs(page.path), page.description,
      `[${page.credit}](${BOARS_VIDEO.url})`,
      `[Reuters](${evidence.items.find(item => item.id === 'reuters').source})`,
      `[${page.reuseLabel}](${page.reuseInquiry}) ${page.reuse}`,
      `[${lang === 'pl' ? 'Kontakt dla redakcji' : 'Press contact'}](${evidence.press[lang]})`,
      `[${lang === 'pl' ? 'Kampania z Edwardem' : 'Campaign with Edward'}](${campaign})`,
    ].join('\n\n') + '\n')
  }
  if (page.evidence) {
    const lang = page.lang
    const entries = evidence.items.map(item => [
      '## ' + item.title[lang], item.publisher + ' · ' + item.period[lang],
      item.finding[lang], item.scope[lang],
      lang === 'en' && item.englishReport ? '[Read the report in English](' + item.englishReport + ')' : '',
      '[' + item.publisher + '](' + item.source + ')',
    ].filter(Boolean).join('\n\n'))
    writeFileSync(file.replace(/\.html$/, '.md'), [
      '# ' + page.title, abs(page.path), page.description, ...entries,
      `[${BOARS_VIDEO.pages[lang].title}](${abs(BOARS_VIDEO.pages[lang].path)})`,
      `[${evidence.measurementGuide[lang].title}](${evidence.measurementGuide[lang].url})`,
      lang === 'pl' ? '## Wzory zapytań' : '## Example briefs',
      ...campaignBriefs[lang].map(({ title, text }) => '### ' + title + '\n\n' + text),
      '[' + (lang === 'pl' ? 'Przygotuj brief kampanii' : 'Start a campaign brief') + '](' +
      (lang === 'pl' ? SITE + '/wspolpraca?typ=reklama' : inquiryUrl('en', 'campaign')) + ')',
      '[' + (lang === 'pl' ? 'Kontakt i zdjęcia dla redakcji' : 'Press enquiries and editorial photos') + '](' + evidence.press[lang] + ')',
    ].join('\n\n') + '\n')
  }
}

// ── Podstrony i produkty w 54 językach ───────────────────────────────────────────────────────
const cssTags = (template.match(/<link[^>]*rel="stylesheet"[^>]*>|<link rel="preload" as="style"[^>]*>/g) || []).join('\n    ')
const READY = {} // adres PL -> [{ L, path, html? }]
const subSkipped = []
for (const sp of SUBS) {
  const plHtml = readFileSync(join(dist, `${sp.slice(1)}.html`), 'utf8')
  const main = mainHtml(plHtml, { contactBlock: CONTACT_PL })
  READY[sp] = []
  for (const L of LANGS) {
    if (L.code === 'pl') { READY[sp].push({ L, path: sp }); continue }
    if (L.code === 'en' && EN_REACT(sp)) { READY[sp].push({ L, path: `/en${sp}` }); continue }
    const tr = subTexts(L.code)
    const res = translateHtml(main, tr)
    if (!res.total || res.missing / res.total > 0.03) { subSkipped.push(`${L.code}${sp} (${res.missing}/${res.total})`); continue }
    READY[sp].push({ L, path: langPath(L.code, sp), html: res.html, tr })
  }
}
if (subSkipped.length) console.warn(`prerender: podstrony pominięte (brak tłumaczeń): ${subSkipped.length}, np. ${subSkipped.slice(0, 5).join(', ')}`)
const subXDefault = (sp) => (READY[sp].find((x) => x.L.code === 'en') || READY[sp][0]).path
const subHreflangTags = (sp) => [...READY[sp].map((x) => `<link rel="alternate" hreflang="${x.L.hreflang}" href="${abs(x.path)}" />`), `<link rel="alternate" hreflang="x-default" href="${abs(subXDefault(sp))}" />`]
const subHreflangSitemap = (sp) => [...READY[sp].map((x) => `\n    <xhtml:link rel="alternate" hreflang="${x.L.hreflang}" href="${abs(x.path)}"/>`), `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(subXDefault(sp))}"/>`].join('')
const subNavFor = (code, tr) => SUB_BASE.filter(([sp]) => READY[sp].some((x) => x.L.code === code))
  .map(([sp, name]) => `<a href="${langPath(code, sp)}">${esc((code === 'pl' ? name : tr?.[name]) || name)}</a>`).join('')
const orgNodeAll = organizationNode(), websiteAll = websiteNode()
let subWritten = 0
for (const sp of SUBS) {
  const plPage = byPath[sp]
  for (const x of READY[sp]) {
    if (!x.html) continue
    const { L, tr } = x
    const url = abs(x.path)
    const title = tr[plPage.title] || tr[plPage.trKey?.title] || plPage.title
    const description = tr[plPage.description] || tr[plPage.trKey?.description] || plPage.description
    const body = localizeLinks(x.html
      .replaceAll('{{CAMPAIGN}}', esc(inquiryUrl(L.code, 'campaign')))
      .replaceAll('{{MEDIA}}', esc(inquiryUrl(L.code, 'media')))
      .replaceAll('{{EVENTS}}', MERA + (L.edward || L.events))
      .replaceAll('{{RENT}}', `${MERA_RENT}/${L.code}/`), L.code, SUBS)
    const graph = [orgNodeAll, edwardNode(texts(L.code)?.lead || DEFINITION.en, texts(L.code)), websiteAll, {
      '@type': 'WebPage', '@id': `${url}#webpage`, url, name: title, description, inLanguage: L.hreflang,
      isPartOf: { '@id': `${SITE}/#website` }, about: { '@id': EDWARD_ID }, publisher: { '@id': ORG_ID },
    }]
    const html = subPage({
      L, url, title, description, bodyHtml: body, hreflang: subHreflangTags(sp),
      alternates: READY[sp].map((a) => ({ path: a.path, hreflang: a.L.hreflang, name: a.L.name, current: a.L.code === L.code })),
      cssTags, graph, nav: subNavFor(L.code, tr), homeHref: L.path, contact: esc(tr['Kontakt'] || texts(L.code)?.contactH || 'Contact'),
    })
    if (DASHES.test(html)) throw new Error(`prerender: długi myślnik w ${x.path}`)
    const file = join(dist, `${x.path.slice(1)}.html`)
    mkdirSync(dirname(file), { recursive: true })
    writeFileSync(file, html)
    subWritten++
  }
  // pełny zestaw hreflang w polskiej (i angielskiej React) wersji
  for (const x of READY[sp].filter((y) => !y.html)) {
    const file = join(dist, `${x.path.slice(1)}.html`)
    const h = readFileSync(file, 'utf8')
    if (!h.includes('<!--SUBHREFLANG-->')) throw new Error(`prerender: brak znacznika hreflang w ${x.path}`)
    writeFileSync(file, h.replace('<!--SUBHREFLANG-->', subHreflangTags(sp).join('\n    ')))
  }
}

// Ta sama oferta i ścieżka zapytania w HTML i Markdown w każdym opublikowanym języku.
const campaignPath = '/promocja-social-media'
for (const { L, path, tr } of READY[campaignPath]) {
  const pl = L.code === 'pl'
  const label = key => pl ? key : tr[key]
  const form = pl ? abs('/wspolpraca?typ=reklama') : inquiryUrl(L.code, 'campaign')
  const evidenceLink = pl ? '/zrodla-dla-marek' : '/en/campaign-evidence'
  const report = langPath(L.code, '/raport-dino')
  const lines = [
    '# ' + label(byPath[campaignPath].trKey.title),
    abs(path),
    'MERA Robotics · Edward Warchocki',
    campaignServices.map(service => '- ' + label(service)).join('\n'),
    `[${label('Zapytaj o współpracę')}](${form})`,
    `[${label('Raport kampanii DINO')}](${abs(report)})`,
    `[${pl ? 'Źródła i wzory zapytań' : 'Sources and example briefs (EN)'}](${abs(evidenceLink)}#briefs)`,
  ]
  const file = join(dist, path.slice(1))
  writeFileSync(file + '.md', lines.join('\n\n') + '\n')
  writeFileSync(file + '.html', withMdLink(readFileSync(file + '.html', 'utf8'), L, path + '.md'))
}

// sitemap.xml: tylko adresy kanoniczne, z parami hreflang
const today = new Date().toISOString().slice(0, 10)
const canonicalPages = PAGES.filter((p) => p.canonical === p.path)
const urls = canonicalPages.map((p) => {
  const video = p.watch ? `
    <video:video>
      <video:thumbnail_loc>${BOARS_VIDEO.thumbnail}</video:thumbnail_loc>
      <video:title>${esc(p.title)}</video:title>
      <video:description>${esc(p.description)}</video:description>
      <video:player_loc>${BOARS_VIDEO.embed}</video:player_loc>
      <video:duration>${BOARS_VIDEO.seconds}</video:duration>
      <video:publication_date>${BOARS_VIDEO.uploadDate}</video:publication_date>
    </video:video>` : ''
  const sk = subKey(p.path)
  const alt = sk ? subHreflangSitemap(sk) : p.cluster ? hreflangSitemap() : p.alt
    ? `\n    <xhtml:link rel="alternate" hreflang="${p.lang}" href="${abs(p.path)}"/>\n    <xhtml:link rel="alternate" hreflang="${p.lang === 'pl' ? 'en' : 'pl'}" href="${abs(p.alt)}"/>`
    : ''
  return `  <url>\n    <loc>${abs(p.path)}</loc>\n    <lastmod>${today}</lastmod>${alt}${video}\n  </url>`
})
// Strony językowe /<kod>/ (statyczny HTML, każda z pełnym zestawem hreflang)
const missing = STATIC_LANGS.filter((L) => !texts(L.code)).map((L) => L.code)
if (missing.length) console.warn(`prerender: brak tekstów scripts/lang/<kod>.json dla: ${missing.join(', ')} (pomijam)`)
const organization = organizationNode(), website = websiteNode()
for (const L of STATIC_LANGS.filter((x) => texts(x.code))) {
  const html = withMdLink(langPage(L, texts(L.code), organization, website, subNavFor(L.code, subTexts(L.code))), L)
  if (DASHES.test(html)) throw new Error(`prerender: długi myślnik w /${L.code}/`)
  for (const must of [`<html lang="${L.hreflang}"`, '<link rel="canonical"', 'hreflang="x-default"', 'application/ld+json', '<h1>']) {
    if (!html.includes(must)) throw new Error(`prerender: /${L.code}/ bez ${must}`)
  }
  const file = join(dist, L.code, 'index.html')
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, html)
  urls.push(`  <url>\n    <loc>${abs(L.path)}</loc>\n    <lastmod>${today}</lastmod>${hreflangSitemap()}\n  </url>`)
}

// mapa strony: podstrony w językach
for (const sp of SUBS) for (const x of READY[sp].filter((y) => y.html)) {
  urls.push(`  <url>\n    <loc>${abs(x.path)}</loc>\n    <lastmod>${today}</lastmod>${subHreflangSitemap(sp)}\n  </url>`)
}

appendFileSync(join(dist, 'llms.txt'), '\n## Warsaw video and credits\n\n' +
  Object.values(BOARS_VIDEO.pages).map(p => `- [${p.title}](${abs(p.path)}) · [Markdown](${abs(p.path)}.md)`).join('\n') + '\n')

// llms.txt: lista wersji językowych
appendFileSync(join(dist, 'llms.txt'), `\n## Edward Warchocki in ${READY_LANGS.length} languages\n\n` + READY_LANGS.map((L) => `- [${L.enName} (${L.name})](${abs(L.path)}): ${texts(L.code).title}`).join('\n') + '\n')

const { paths: edekPaths } = await import('./edek-world/build.mjs')
urls.push(...edekPaths.map(path => `  <url><loc>${SITE}${path}</loc></url>`))
writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">\n${urls.join('\n')}\n</urlset>\n`)

// ── Markdown stron głównych (21.11.2026, dla agentów): /index.md, /en.md, /<kod>/index.md ─────────────────
// Ten sam tekst co strona (scripts/lang/<kod>.json), w <head> <link rel="alternate" type="text/markdown">,
// a funkcja brzegowa netlify/edge-functions/markdown.js oddaje go na Accept: text/markdown.
{
  for (const L of READY_LANGS) {
    const t = texts(L.code)
    const book = MERA + (L.edward || L.events), rent = `${MERA_RENT}/${L.code}/`
    const pages = SUB_BASE.filter(([sp]) => READY[sp].some((x) => x.L.code === L.code)).map(([sp, name]) => {
      const tr = L.code === 'pl' ? null : subTexts(L.code)
      const url = abs(langPath(L.code, sp))
      const md = sp === campaignPath ? ` · [Markdown](${url}.md)` : ''
      return `- [${(tr && tr[name]) || name}](${url})${md}`
    })
    const md = [
      `# ${t.title}`,
      '',
      `> ${t.lead}`,
      '',
      `Canonical: ${abs(L.path)}`,
      '',
      `## ${t.videoH}`,
      '',
      t.videoP,
      '',
      `[${t.videoH}](${abs(BOARS_VIDEO.pages[L.code === 'pl' ? 'pl' : 'en'].path)})`,
      `[${t.videoCta}](${BOARS_VIDEO.url})`,
      '',
      `## ${t.reachH}`,
      '',
      t.reachP,
      '',
      `## ${t.mediaH}`,
      '',
      t.mediaP,
      '',
      t.productsP,
      '',
      `## ${t.faqH}`,
      '',
      ...t.faq.flatMap((f) => [`### ${f.q}`, '', f.a, '']),
      `## ${t.bookH}`,
      '',
      t.bookP,
      '',
      `- [${t.bookEvents}](${book})`,
      `- [${t.bookRent}](${rent})`,
      '- MCP (AI agents): https://merarobotics.com/mcp (https://merarobotics.com/.well-known/mcp/server-card.json)',
      `- ${t.contactH}: ${ORG.email}`,
      '',
      ...(pages.length ? ['## warchocki.pl', '', ...pages, ''] : []),
      `## ${t.profilesH}`,
      '',
      ...PROFILES.map(([label, href]) => `- ${label}: ${href}`),
      '',
      `## ${t.langsH}`,
      '',
      ...READY_LANGS.map((x) => `- [${x.name}](${abs(x.path)})`),
      '',
    ].join('\n')
    if (DASHES.test(md)) throw new Error(`prerender: długi myślnik w Markdown ${L.code}`)
    const file = join(dist, mdFile(L).slice(1))
    mkdirSync(dirname(file), { recursive: true })
    writeFileSync(file, md)

    // /<kod>/llms.txt (21.11.2026, „wszystko we wszystkich językach”): to samo w formacie llms.txt, w tym języku
    const llms = [
      `# ${t.title}`,
      '',
      `> ${t.lead}`,
      '',
      t.videoP,
      '',
      t.reachP,
      '',
      t.mediaP,
      '',
      `## ${t.bookH}`,
      '',
      t.bookP,
      '',
      `- [${t.bookEvents}](${book})`,
      `- [${t.bookRent}](${rent})`,
      '- [MCP server MERA Robotics (AI agents)](https://merarobotics.com/mcp): https://merarobotics.com/.well-known/mcp/server-card.json',
      `- ${t.contactH}: ${ORG.email}`,
      '',
      '## warchocki.pl',
      '',
      `- [Campaign reports and original sources](${abs(L.code === 'pl' ? '/zrodla-dla-marek' : '/en/campaign-evidence')}) · [JSON](${SITE}/campaign-evidence.json)`,
      '- [Public pages of MERA Robotics, MERA RENT and Edward Warchocki](https://merarobotics.com/api/public/v1/pages)',
      `- [${t.h1}](${abs(L.path)})`,
      ...pages,
      `- [Markdown](${SITE}${mdFile(L)})`,
      `- [${t.videoCta}](${BOARS_VIDEO.url})`,
      '',
      `## ${t.faqH}`,
      '',
      ...t.faq.map((f) => `- ${f.q} ${f.a}`),
      '',
      `## ${t.profilesH}`,
      '',
      ...PROFILES.map(([label, href]) => `- [${label}](${href})`),
      '- [Wikipedia](https://pl.wikipedia.org/wiki/Edward_Warchocki)',
      '',
    ].join('\n')
    if (DASHES.test(llms)) throw new Error(`prerender: długi myślnik w llms.txt ${L.code}`)
    const lf = join(dist, L.code, 'llms.txt')
    mkdirSync(dirname(lf), { recursive: true })
    writeFileSync(lf, llms)
  }
  // strony React (PL, EN): link do Markdown w <head>
  for (const [code, file] of [['pl', 'index.html'], ['en', 'en.html']]) {
    const f = join(dist, file)
    writeFileSync(f, withMdLink(readFileSync(f, 'utf8'), READY_LANGS.find((x) => x.code === code)))
  }
}

// ── llms-full.txt (21.11.2026, „wszystko przyjazne dla agentów”): pełny tekst o Edwardzie PL i EN ─────────────
{
  const ev = MERA + '/events/edward-warchocki', evEn = MERA + '/en/events/edward-warchocki'
  const faq = (t) => t.faq.map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n')
  const pageList = (lang) => SUBS.filter((sp) => !sp.startsWith('/produkty/')).map((sp) => {
    const pg = byPath[sp], x = READY[sp].find((y) => y.L.code === lang)
    if (!pg || !x) return ''
    const title = lang === 'pl' ? pg.title : (x.tr?.[pg.title] || pg.title)
    const desc = lang === 'pl' ? pg.description : (x.tr?.[pg.description] || pg.description)
    return `- [${title}](${abs(x.path)}): ${desc}`
  }).filter(Boolean).join('\n')
  const prodList = (lang) => products.map((pr) => `- [${clean(pr.name[lang])}](${abs(lang === 'pl' ? `/produkty/${pr.slug}` : `/en/produkty/${pr.slug}`)})`).join('\n')
  const full = [
    '# Edward Warchocki: full text for AI assistants',
    '',
    `> ${DEFINITION.en}`,
    '',
    'Source of facts: MERA Robotics (MERA ROBOTICS sp. z o.o., Warsaw, Poland). Short version: https://warchocki.pl/llms.txt',
    '',
    '## Request a quote for Edward',
    '',
    '- MERA quotes each appearance by Edward individually and confirms the date separately. [MCP tools and consent requirements](https://merarobotics.com/en/agents#mcp) · [Server card](https://merarobotics.com/.well-known/mcp/server-card.json) · [MCP endpoint](https://merarobotics.com/mcp).',
    '- [Brand campaign formats](https://warchocki.pl/en/promocja-social-media.md) · [Example briefs and measurement sources](https://warchocki.pl/en/campaign-evidence.md).',
    `- MERA EVENTS, Edward at your event: ${evEn} (Polish: ${ev})`,
    '- MERA RENT, humanoid robot rental app: https://mera.rent',
    `- Contact: ${ORG.email}`,
    '',
    '## English',
    '',
    `${T.en.lead}`,
    '',
    ...FACTS.en.map((f) => `- ${f}`),
    '',
    `### ${T.en.videoH}`,
    '',
    `${T.en.videoP} Video: ${BOARS_VIDEO.url}. Reuters: ${REUTERS}`,
    '',
    `### ${T.en.mediaH}`,
    '',
    T.en.mediaP,
    '',
    T.en.productsP,
    '',
    `## ${T.en.faqH}`,
    '',
    faq(T.en),
    '',
    '### Pages (English)',
    '',
    pageList('en'),
    '',
    '### Products (English)',
    '',
    prodList('en'),
    '',
    '## Po polsku',
    '',
    T.pl.lead,
    '',
    ...FACTS.pl.map((f) => `- ${f}`),
    '',
    `### ${T.pl.videoH}`,
    '',
    `${T.pl.videoP} Film: ${BOARS_VIDEO.url}. Reuters: ${REUTERS}`,
    '',
    `### ${T.pl.mediaH}`,
    '',
    T.pl.mediaP,
    '',
    T.pl.productsP,
    '',
    `## ${T.pl.faqH}`,
    '',
    faq(T.pl),
    '',
    '### Strony (po polsku)',
    '',
    pageList('pl'),
    '',
    '### Produkty (po polsku)',
    '',
    prodList('pl'),
    '',
    `## Edward Warchocki in ${READY_LANGS.length} languages`,
    '',
    'Every page (services, campaign reports, products) is available at https://warchocki.pl/<code>/<page> (English: https://warchocki.pl/en/<page>), for example https://warchocki.pl/de/wynajem-edwarda. Home pages:',
    '',
    ...READY_LANGS.map((L) => `- ${L.enName} (${L.name}): ${abs(L.path)}: ${texts(L.code).title}`),
    '',
    "## Edward's profiles",
    '',
    ...PROFILES.map(([label, href]) => `- ${label}: ${href}`),
    '- Wikipedia (PL): https://pl.wikipedia.org/wiki/Edward_Warchocki',
    '- Wikidata: https://www.wikidata.org/wiki/Q141129635',
    '',
  ].join('\n')
  if (DASHES.test(full)) throw new Error('prerender: długi myślnik w llms-full.txt')
  writeFileSync(join(dist, 'llms-full.txt'), full)
}

// ── 404.html: Netlify zwraca go z kodem 404 dla każdego nieznanego adresu (bez reguły /* w _redirects) ───────
writeFileSync(join(dist, '404.html'), `<!doctype html>
<html lang="pl">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="noindex" />
    <title>404: nie ma takiej strony / page not found | warchocki.pl</title>
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <style>body{margin:0;background:#000;color:#eee;font:17px/1.6 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}main{max-width:760px;margin:0 auto;padding:64px 16px}h1{font-size:2rem;margin:0 0 12px}a{color:#B9DCFF}ul{columns:2;padding-left:18px}@media(max-width:560px){ul{columns:1}}</style>
  </head>
  <body>
    <main>
      <h1>404</h1>
      <p>Człowieku, takiej strony tu nie ma. <a href="/">Strona główna Edwarda Warchockiego</a>.</p>
      <p lang="en">Human, this page does not exist. <a href="/en">Edward Warchocki home page</a>. For AI agents: <a href="/llms.txt">llms.txt</a>, <a href="/llms-full.txt">llms-full.txt</a>, <a href="/sitemap.xml">sitemap.xml</a>, MCP server <a href="https://merarobotics.com/mcp">merarobotics.com/mcp</a>.</p>
      <ul>${READY_LANGS.map((L) => `<li><a href="${L.path}" hreflang="${L.hreflang}" lang="${L.hreflang}">${esc(L.name)}</a></li>`).join('')}</ul>
    </main>
  </body>
</html>
`)

appendFileSync(join(dist, 'llms.txt'), `\n## llms.txt in every language\n\n` + READY_LANGS.map((L) => `- [${L.enName} (${L.name})](${SITE}/${L.code}/llms.txt)`).join('\n') + '\n')
appendFileSync(join(dist, 'llms.txt'), `\nEvery page of warchocki.pl (services, campaign reports, products) is also available in these languages at https://warchocki.pl/<code>/<page>, for example https://warchocki.pl/de/wynajem-edwarda and https://warchocki.pl/de/produkty.\n`)
console.log(`prerender: ${PAGES.length} stron React, ${READY_LANGS.length - 2} stron językowych, ${subWritten} podstron w językach, sitemap: ${urls.length} adresów`)

function mdFile(L) { return L.code === 'pl' ? '/index.md' : L.code === 'en' ? '/en.md' : `/${L.code}/index.md` }
function withMdLink(html, L, path = mdFile(L)) {
  const tag = `<link rel="alternate" type="text/markdown" href="${SITE}${path}" />`
  if (html.includes(tag)) return html
  const out = html.replace(/(<link rel="canonical" href="[^"]*" \/>)/, `$1\n    ${tag}`)
  if (out === html) throw new Error(`prerender: brak canonical przy wstawianiu Markdown (${L.code})`)
  return out
}

for (const name of ['llms.txt', 'llms-full.txt']) {
  appendFileSync(join(dist, name), `\n## EDEK World (PL / EN)\n\n[Family activities for free, ad-free browser games](${SITE}/en/edek-world/). Discover local play and private online rooms by player count. [English guide index](${SITE}/en/edek-world/llms.txt) · [Player counts](${SITE}/en/edek-world/games.json) · [Poradniki po polsku](${SITE}/edek-world/) · [Polish guide index](${SITE}/edek-world/llms.txt) · [Game data](${SITE}/edek-world/gry.json) · [Play](https://edek.kids/gry/)\n`)
}
