// warchocki.pl: zgłasza adresy z produkcyjnej sitemapy do IndexNow (Bing, Yandex, Seznam, Naver; api.indexnow.org
// przekazuje zgłoszenie pozostałym wyszukiwarkom protokołu). Klucz jest publiczny: public/<klucz>.txt.
// Po publikacji można podać zmienione strony: node scripts/indexnow.mjs --path /en/campaign-evidence --path /zrodla-dla-marek [--dry-run].
import { pathToFileURL } from 'node:url'
import { STATIC_LANGS, LANGS } from './lang/langs.mjs'

const HOST = 'warchocki.pl'
const KEY = '362984f88cdaeadb00c1f030f721ead2'
const SITE = 'https://' + HOST

export function submissionUrls(args, sitemap) {
  const paths = []
  let localesOnly = false
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--dry-run') continue
    if (args[i] === '--only-new') { localesOnly = true; continue }
    if (args[i] !== '--path' || !args[i + 1]?.startsWith('/')) throw Error('Expected --path /published-page, --only-new or --dry-run')
    const path = args[++i]
    if (!sitemap.has(SITE + path)) throw Error('Page is not in the live sitemap: ' + path)
    paths.push(SITE + path)
  }
  if (paths.length) {
    if (localesOnly) throw Error('Choose exact pages or language pages')
    return [...new Set(paths)]
  }
  const pages = [...sitemap].filter(url => !localesOnly || STATIC_LANGS.some(locale => url === SITE + locale.path))
  return [...new Set([...pages, SITE + '/llms.txt', SITE + '/llms-full.txt', ...LANGS.map(locale => SITE + '/' + locale.code + '/llms.txt')])]
}

async function run(args) {
  const get = url => fetch(url, { redirect: 'error', signal: AbortSignal.timeout(20000) })
  const sitemap = await get(SITE + '/sitemap.xml')
  if (!sitemap.ok) throw Error('Cannot read live sitemap: ' + sitemap.status)
  const xml = await sitemap.text()
  const indexed = new Set([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]).filter(url => url.startsWith(SITE + '/')))
  if (!indexed.size) throw Error('No public pages in sitemap')
  const urls = submissionUrls(args, indexed)
  if (args.includes('--path')) {
    for (const url of urls) {
      const page = await get(url)
      const html = await page.text()
      if (page.status !== 200 || !html.includes('rel="canonical" href="' + url + '"') || /\b(noindex|none)\b/i.test(page.headers.get('x-robots-tag') || '') || /<meta[^>]+name=["']robots["'][^>]*(?:noindex|\bnone\b)/i.test(html)) throw Error('Page is not ready: ' + url)
    }
  }
  if (args.includes('--dry-run')) { console.log('Checked URLs:', urls.length); return }
  const keyLocation = SITE + '/' + KEY + '.txt'
  const keyFile = await get(keyLocation)
  if (!keyFile.ok || (await keyFile.text()).trim() !== KEY) throw Error('Public key file unavailable')
  const response = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation, urlList: urls }),
    signal: AbortSignal.timeout(20000),
  })
  console.log('IndexNow:', response.status, 'URLs:', urls.length)
  if (![200, 202].includes(response.status)) throw Error('IndexNow did not accept the request')
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) await run(process.argv.slice(2))
