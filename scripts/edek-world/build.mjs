// Static Polish game guides. The game catalogue and editorial copy are reviewed together.
import { readFileSync, mkdirSync, writeFileSync, copyFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { join, dirname } from 'node:path'
import * as ed from './editorial.mjs'

const dir = dirname(fileURLToPath(import.meta.url))
const dest = join(dir, '../../dist/edek-world')
const games = JSON.parse(readFileSync(join(dir,'catalog.json'),'utf8'))
const {site, brand, guides} = ed
const kid = 'https://edek.kids'
const help = 'https://en.help.roblox.com/hc/en-us/articles/30428310121620-Parental-Controls-Overview'
const date = '2026-12-14'
const url = (s='') => site + '/edek-world/' + (s ? s+'/' : '')
const link = (s='') => url(s).slice(site.length)
const play = g => kid+'/gry/'+g.slug+'/'
const write = (file, str) => {
  const path = join(dest, file)
  mkdirSync(dirname(path),{recursive:true})
  writeFileSync(path, str+'\n')
}
const h = t => String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const json = obj => JSON.stringify(obj).replaceAll('<','\\u003c')
const bySlug = new Map(games.map(g => [g.slug,g]))
const pick = s => {
  if (!bySlug.has(s)) throw Error('Nieznana gra '+s)
  return bySlug.get(s)
}
export const paths = ['',...games.map(g=>g.slug),...guides.map(g=>g.slug)].map(link)
if(new Set(paths).size!==paths.length) throw Error('Powtórzony adres')
const range = n => n===2 ? '2 osoby' : `od 2 do ${n} osób`
const modes = g => [
  g.publicMax ? `Port publiczny do ${g.publicMax} osób` : 'Solo',
  g.privateMax && 'Online '+range(g.privateMax),
  g.simultaneous && 'Razem na ekranie · 2 osoby',
  g.turns && 'Na zmianę · '+range(g.turns)
].filter(Boolean)
const modeText = g => modes(g).join(' · ')
const topic = g => (g.publicMax?'Port publiczny':g.privateMax?'Prywatny pokój':'Gra solo')
const gameData = games.map(g=>({
  name:g.title, url:play(g), article:url(g.slug), summary:g.heading, free:true, ads:false,
  solo:!g.publicMax, privateMax:g.privateMax, publicMax:g.publicMax,
  sameDeviceSimultaneous:g.simultaneous, sameDeviceTurnsMax:g.turns,
  image:kid+g.image, video:g.video?kid+g.video:null
}))
const related = g => {
  const score = z => g.tags.filter(t=>z.tags.includes(t)).length*3 + (z.focus===g.focus?2:0) +
    (g.simultaneous&&z.simultaneous?3:0)+(g.turns&&z.turns?4:0)+(g.privateMax===z.privateMax?1:0)
  return games.filter(z=>z!==g).sort((a,b)=>score(b)-score(a)).slice(0,3)
}
function card(g,filter=false){
  return `<a class="game" href="${link(g.slug)}"${filter?` data-games data-n="${g.privateMax}" data-p="${g.publicMax}" data-d="${g.simultaneous}" data-t="${g.turns}" data-f="${g.focus}" data-tags="${h(g.tags.join(' '))}"`:''}>
    <img src="${kid+g.image}" loading="lazy" decoding="async" alt="" width="480" height="270">
    <div><small>${h(modeText(g))}</small><h3>${h(g.title)}</h3><span>${h(g.heading)}</span></div></a>`
}
const more = (list, title) => `<section class="next"><h2>${title}</h2><div class="grid">${list.map(g=>card(g)).join('')}</div></section>`
const mdList = list => list.map(g=>`- [${g.title}](${url(g.slug)}) · ${modeText(g)}. ${g.heading}. [Graj](${play(g)})`).join('\n')
const menu = ['Porównanie z Roblox','Jeden ekran','Gra online']
const guideLinks = s => guides.map((a,i)=>s===a.slug?'':`<a href="${link(a.slug)}">${menu[i]}</a>`).join('')
const source = `<a href="${kid}/gry/">Katalog EDEK Kids</a> <a href="${kid}/edek-world/">O EDEK World</a>`
const org = {'@type':'Organization', name:brand, url:site+'/'}
function page({slug='',title,desc,hero,html,md,extra={}}){
  const canonical = url(slug)
  const isArticle = Boolean(slug)
  const markdown = link()+(slug||'index')+'.md'
  const crumbs = [[brand, site+'/'],['EDEK World',url()],...(slug?[[title,canonical]]:[])]
  const info = {
    '@context':'https://schema.org','@graph':[
      {'@type': isArticle?'Article':'CollectionPage',headline:title,name:title,url:canonical,
       mainEntityOfPage:canonical,description:desc,inLanguage:'pl',isAccessibleForFree:true,
       dateModified:date,publisher:org,author:org,image:kid+hero.image,...extra},
      {'@type':'BreadcrumbList',itemListElement:crumbs.map(([name,item],i)=>({'@type':'ListItem',position:i+1,name,item}))}
    ]
  }
  write((slug?slug+'/':'')+'index.html',`<!doctype html>
<html lang="pl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${h(title)} | ${brand}</title><meta name="description" content="${h(desc)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" type="text/markdown" href="${markdown}">
<meta property="og:url" content="${canonical}"><meta property="og:locale" content="pl_PL"><meta property="og:type" content="${isArticle?'article':'website'}"><meta property="og:title" content="${h(title)}"><meta property="og:site_name" content="${brand}"><meta property="og:description" content="${h(desc)}"><meta property="og:image" content="${kid+hero.image}"><meta name="twitter:card" content="summary_large_image">
<meta name="robots" content="index,follow,max-image-preview:large"><link rel="stylesheet" href="/edek-world/style.css">
<script type="application/ld+json">${json(info)}</script>${isArticle?'':'<script defer src="/edek-world/finder.js"></script>'}</head>
<body class="${ed.theme}"><a class="skip" href="#tresc">Przejdź do treści</a>
<header><nav class="wrap"><a class="brand" href="/">${brand}</a><a href="/edek-world/">EDEK World</a><a class="lookup" href="/edek-world/#gry">Wybierz grę ↓</a></nav></header>
<main id="tresc" class="wrap">${html}</main>
<footer><div class="wrap"><b>${brand} · ${ed.series}</b><p>Stan katalogu na 14 grudnia 2026 r. Gry w przeglądarce są darmowe, bez reklam i zakupów w grze.</p>
<nav>${source}<a href="${markdown}">Wersja tekstowa</a><a href="/edek-world/gry.json">Dane o grach</a></nav></div></footer></body></html>`)
  write(markdown.split('/').pop(),`# ${title}\n\n${canonical}\n\n${md}\n\n${brand} · 14 grudnia 2026 r. · [Katalog EDEK Kids](${kid}/gry/) · [O EDEK World](${kid}/edek-world/)`)
}
function sections(blocks){
  const render = v=>Array.isArray(v)?'<ul>'+v.map(t=>`<li>${h(t)}</li>`).join('')+'</ul>':v.roblox?`<p><a href="${help}">Ustawienia rodzica w Roblox w oficjalnej pomocy</a></p>`:`<p>${h(v)}</p>`
  const txt = v=>Array.isArray(v)?v.map(t=>'- '+t).join('\n'):v.roblox?`[Ustawienia rodzica w Roblox](${help})`:v
  return {
    html:blocks.map(([title,...body])=>`<section><h2>${h(title)}</h2>${body.map(render).join('')}</section>`).join(''),
    md:blocks.map(([title,...body])=>`## ${title}\n\n${body.map(txt).join('\n\n')}`).join('\n\n')
  }
}
function setup(g) {
  const a=[]
  if(g.publicMax) return ['Do portu wchodzi się bez kodu. W jednym miejscu może się spotkać do 32 osób, również nieznajomych. Na pierwszą wizytę wejdźcie razem z dzieckiem. Jeśli chcecie grać tylko z rodziną, wybierzcie tytuł z prywatnym pokojem.']
  if(g.simultaneous) a.push('Dwie osoby mogą sterować równocześnie przy jednym ekranie. Wybierzcie tryb lokalny i sprawdźcie przed startem, które przyciski należą do każdego gracza. Na wspólnej klawiaturze wypróbujcie oba zestawy naraz.')
  if(g.turns) a.push(`Na jednym urządzeniu zagrają ${g.turns===2?'dwie osoby':'od dwóch do czterech osób'}. Wybierzcie grę na zmianę. Po swoim ruchu oddajcie sterowanie następnej osobie. Na taki wspólny wieczór wystarczy jeden ekran.`)
  if(g.privateMax) a.push(`Możesz zagrać solo albo założyć prywatny pokój online. ${g.privateMax===2?'Zagracie w nim we dwoje.':`W pokoju zmieści się od 2 do ${g.privateMax} osób razem z gospodarzem.`} Otwórzcie grę na swoich urządzeniach. Jedna osoba tworzy pokój w menu online i przekazuje kod pozostałym. Użyjcie pseudonimów i udostępnijcie zaproszenie tylko znajomym.`)
  else a.push('To gra dla jednej osoby. Jedno z was może sterować, a drugie obserwować i podpowiadać. Przy następnym podejściu zamieńcie się rolami. Taka domowa zabawa nie wymaga osobnego trybu dla dwóch osób. Gra nie ma prywatnego pokoju online.')
  return a
}
function media(g){
  return g.video?`<video controls playsinline preload="none" poster="${kid+g.image}" aria-label="Fragment gry ${h(g.title)}" src="${kid+g.video}"></video>`:`<img src="${kid+g.image}" alt="Okładka gry ${h(g.title)}">`
}
const nav = s => `<nav class="guides">${guideLinks(s)}</nav>`
for (const g of games){
  const title = g.title+' | '+g.heading
  const desc = g.title+' w EDEK World. '+modeText(g)+'. '+g.heading+'. Darmowa gra bez reklam.'
  const body = sections(ed.blocks(g))
  const instructions = setup(g)
  const others = related(g)
  const cta = `<a class="button" href="${play(g)}">Zagraj za darmo ↗</a>`
  const html = `<article><div class="hero"><div><div class="label">EDEK World / ${ed.series}</div><h1>${h(g.title)}</h1>
    <p class="lead">${h(g.lead)}</p>${cta}</div><figure>${media(g)}<figcaption>${g.video?'Zobacz rozgrywkę':'EDEK Kids'} · ${h(g.title)}</figcaption></figure></div>
    <div class="columns"><div class="copy">${body.html}</div>
    <aside><div class="label">${topic(g)}</div><h2>${ed.section}</h2><b>${h(modeText(g))}</b>
    ${instructions.map(t=>`<p>${h(t)}</p>`).join('')}<a href="${play(g)}">Otwórz grę na edek.kids ↗</a>
    <p>Gra w przeglądarce. Bez opłat, reklam i zakupów w grze.</p></aside></div></article>
    ${more(others,'Co jeszcze warto wypróbować?')}${nav()}`
  const md = `${g.lead}\n\n${modeText(g)}. Gra darmowa, bez reklam i zakupów w grze.\n\n[Zagraj](${play(g)})\n\n${body.md}\n\n## ${ed.section}\n\n${instructions.join('\n\n')}\n\n## Podobne gry\n\n${mdList(others)}`
  const gameMode = g.publicMax?['MultiPlayer']:['SinglePlayer',...(g.privateMax?['MultiPlayer']:[])]
  page({slug:g.slug,title,desc,hero:g,html,md,extra:{about:{
    '@type':'VideoGame',name:g.title,url:play(g),image:kid+g.image,gamePlatform:'Web browser',applicationCategory:'GameApplication',
    playMode:gameMode.map(v=>'https://schema.org/'+v),isAccessibleForFree:true,
    numberOfPlayers:{'@type':'QuantitativeValue',minValue:1,maxValue:Math.max(1,g.privateMax,g.publicMax,g.turns,g.simultaneous)}
  }}})
}
for (const a of guides) {
  const list=a.games.map(pick)
  const body=sections(a.body)
  const html=`<article class="feature"><div class="label">EDEK World / ${ed.series}</div><h1>${h(a.title)}</h1><p class="lead">${h(a.lead)}</p>
  <div class="columns"><div class="copy">${body.html}</div><aside><img alt="" src="${kid+list[0].image}"><h2>Gry z artykułu</h2>${list.map(g=>`<p><a href="${link(g.slug)}">${h(g.title)}</a><br>${h(modeText(g))}</p>`).join('')}</aside></div></article>${nav(a.slug)}`
  page({slug:a.slug,title:a.title,desc:a.lead,hero:list[0],html,md:a.lead+'\n\n'+body.md+'\n\n## Gry z artykułu\n\n'+mdList(list)})
}
const hero = pick(ed.featured)
const n = games.filter(g=>g.privateMax).length
const summary = `${games.length} gier · ${n} z prywatnym pokojem · ${games.filter(g=>g.simultaneous||g.turns).length} na jednym ekranie`
const title = 'EDEK World | '+ed.sub+' | '+ed.series
const html = `<div class="hero hub"><div><div class="label">${ed.series}</div><h1>${ed.heading}</h1><h2>${ed.sub}</h2>
  <p class="lead">${ed.intro}</p><a class="button" href="#gry">Znajdź swoją grę ↓</a></div>
  <figure><a href="${link(hero.slug)}"><img src="${kid+hero.image}" alt="${h(hero.title)}"><figcaption>${h(hero.heading)} ↗</figcaption></a></figure></div>
  ${nav()}<section id="gry"><div class="label">${summary}</div><h2>Wybierz grę</h2><p class="description">${ed.hubText}</p>
  <form hidden id="finder"><label>Szukaj<input type="search" placeholder="np. Edek Kart" name="q"></label>
  <label>Liczba osób<select name="players"><option value="0">Dowolna</option>${Array.from({length:20},(_,i)=>`<option value="${i+1}">${i+1}</option>`).join('')}</select></label>
  <label>Sposób gry<select name="mode"><option value="">Wszystkie tryby</option><option value="solo">Solo</option><option value="online">Prywatny pokój</option><option value="local">Jeden ekran</option><option value="dual">Jednocześnie</option><option value="turns">Na zmianę</option><option value="open">Publiczny port</option></select></label>
  <label>Co lubicie?<select name="focus"><option value="">Wszystko</option><option value="razem">Współpraca</option><option value="pojedynek">Rywalizacja</option><option value="budowanie">Budowanie</option><option value="logiczne">Łamigłówki</option><option value="wyscigi">Wyścigi</option><option value="dla-najmlodszych">Dla najmłodszych</option><option value="kreatywne">Tworzenie</option></select></label>
  <button type="reset">Wyczyść</button></form>
  <p role="status" id="status"></p><div class="grid">${games.map(g=>card(g,true)).join('')}</div></section>`
const index = `${ed.intro}\n\n${ed.hubText}\n\n${summary}\n\n${guides.map(g=>`- [${g.title}](${url(g.slug)})`).join('\n')}\n\n## Wszystkie gry\n\n${mdList(games)}`
page({title,desc:ed.intro,hero,html,md:index,extra:{mainEntity:{'@type':'ItemList',numberOfItems:games.length,itemListElement:games.map((g,i)=>({'@type':'ListItem',position:i+1,url:url(g.slug),name:g.title}))}}})
write('llms.txt',`# EDEK World | ${brand}\n\n${index}`)
write('gry.json',JSON.stringify({asOf:date,source:kid+'/gry/',games:gameData},null,2))
write('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map(p=>`<url><loc>${site+p}</loc><lastmod>${date}</lastmod></url>`).join('\n')}\n</urlset>`)
for(const file of ['style.css','finder.js']) copyFileSync(join(dir,file),join(dest,file))
console.log('EDEK World',brand,summary)
