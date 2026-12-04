// Offer Markdown on home, campaign, source and video pages when explicitly requested.
// Prefer the higher quality value. For equal preferences, preserve the client's order.
const wantsMarkdown = (accept) => {
  const choices = (accept || '').toLowerCase().split(',').map(item => {
    const [type, ...parameters] = item.split(';').map(value => value.trim())
    const weight = parameters.find(value => value.startsWith('q='))
    return { type, quality: weight ? Number(weight.slice(2)) : 1 }
  }).filter(({ type, quality }) =>
    (type === 'text/html' || type === 'text/markdown') && quality > 0 && quality <= 1)
  choices.sort((a, b) => b.quality - a.quality)
  return choices[0]?.type === 'text/markdown'
}

const articlePaths = ['/zrodla-dla-marek', '/en/campaign-evidence', '/film/robot-i-dziki-w-warszawie', '/en/video/warsaw-robot-wild-boars']
const isArticle = (p) => articlePaths.includes(p) || p.endsWith('/promocja-social-media')
const mdPathOf = (p) => {
  if (isArticle(p)) return p + '.md'
  if (p === '/') return '/index.md'
  if (p === '/en') return '/en.md'
  const code = p.split('/').filter(Boolean)[0]
  return `/${code}/index.md`
}

export default async (request, context) => {
  if (wantsMarkdown(request.headers.get('accept'))) {
    const url = new URL(request.url)
    const res = await fetch(new URL(mdPathOf(url.pathname), url.origin))
    if (res.ok && !res.headers.get('content-type')?.includes('text/html')) {
      const needsSlash = !isArticle(url.pathname) && url.pathname.length > 1 && !url.pathname.endsWith('/') && url.pathname !== '/en'
      const canonical = needsSlash ? url.pathname + '/' : url.pathname
      return new Response(res.body, {
        status: 200,
        headers: {
          'content-type': 'text/markdown; charset=utf-8',
          vary: 'Accept',
          'cache-control': 'public, max-age=0, must-revalidate',
          link: `<${url.origin}${canonical}>; rel="canonical"`,
        },
      })
    }
  }
  const res = await context.next()
  res.headers.append('vary', 'Accept')
  return res
}

export const config = {
  path: ["/promocja-social-media","/:lang/promocja-social-media","/film/robot-i-dziki-w-warszawie","/en/video/warsaw-robot-wild-boars","/zrodla-dla-marek","/en/campaign-evidence","/","/en","/de","/de/","/fr","/fr/","/it","/it/","/es","/es/","/nl","/nl/","/pt","/pt/","/sv","/sv/","/da","/da/","/no","/no/","/fi","/fi/","/et","/et/","/lv","/lv/","/lt","/lt/","/uk","/uk/","/cs","/cs/","/sk","/sk/","/hu","/hu/","/ro","/ro/","/bg","/bg/","/hr","/hr/","/sl","/sl/","/el","/el/","/ca","/ca/","/eu","/eu/","/gl","/gl/","/cy","/cy/","/ga","/ga/","/mt","/mt/","/lb","/lb/","/is","/is/","/tr","/tr/","/sq","/sq/","/sr","/sr/","/bs","/bs/","/mk","/mk/","/ka","/ka/","/hy","/hy/","/az","/az/","/ru","/ru/","/ar","/ar/","/he","/he/","/zh","/zh/","/ja","/ja/","/ko","/ko/","/hi","/hi/","/id","/id/","/ms","/ms/","/th","/th/","/vi","/vi/","/en-us","/en-us/","/es-la","/es-la/","/pt-br","/pt-br/"],
}
