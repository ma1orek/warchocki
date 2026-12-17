// Static game guides. Both locales share the reviewed player limits, features and original game IDs.
import { readFileSync, mkdirSync, writeFileSync, copyFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { join, dirname } from 'node:path'
import { watch } from './watch.mjs'
import {activities, activityPages, copyMedia} from './activities.mjs'
import * as polish from './editorial.mjs'
import * as english from './editorial.en.mjs'
import { app as appLink, appInfo } from './popular-alternatives.mjs'

const dir = dirname(fileURLToPath(import.meta.url))
const dist = join(dir,'../../dist')
const catalog = JSON.parse(readFileSync(join(dir,'catalog.json'),'utf8'))
const translations = JSON.parse(readFileSync(join(dir,'catalog.en.json'),'utf8'))
const gameKeys = catalog.map(g=>g.slug)
const keys = ['',...gameKeys,...polish.guides.map(g=>g.slug),...activities.map(g=>g.slug)]
const enPaths = new Map([['',''],...gameKeys.map(id=>[id,translations[id]?.path]),...[...english.guides,...activities].map(a=>[a.slug,a.path])])
if (enPaths.size!==keys.length || keys.some(k=>k && !/^[a-z0-9-]+$/.test(enPaths.get(k)||''))) throw Error('Missing translation')
const route = (lang,slug='') => {
  const part = lang==='en' ? enPaths.get(slug) : slug
  if(part===undefined) throw Error('Unknown page: '+slug)
  return (lang==='en'?'/en':'')+'/edek-world/'+(part?part+'/':'')
}
const alt = (slug,tag='link') => ['pl','en','x-default'].map(lang=>
  `<${tag} rel="alternate" hreflang="${lang}" href="${polish.site+route(lang==='pl'?'pl':'en',slug)}" />`).join('')
export const paths = ['pl','en'].flatMap(lang=>keys.map(k=>route(lang,k)))
if(new Set(paths).size!==paths.length) throw Error('Duplicate guide path')

for (const ed of [polish,english]) {
  const en = ed === english
  const lang = en?'en':'pl'
  const other = en?'pl':'en'
  const t = (pl,english) => en ? english : pl
  const dest = join(dist,route(lang))
  const feedName = t('gry.json','games.json')
  const otherTitles = new Map(catalog.map(g=>[g.slug,en ? g.title : translations[g.slug].title]))
  const games = catalog.map(g=>en ? {...g,...translations[g.slug]} : g)
  const {site, brand, guides} = ed
  const kid = 'https://edek.kids'
  const help = 'https://en.help.roblox.com/hc/en-us/articles/30428310121620-Parental-Controls-Overview'
  const date = '2026-12-15'
  const revised = slug => !slug || slug==='film-z-rozgrywki' || activities.some(a=>a.slug===slug)
  const fresh = new Map(guides.filter(a=>a.updated).map(a=>[a.slug,a.updated]))
  const updated = slug => fresh.get(slug)||(revised(slug)?date:'2026-12-14')
  const url = (s='') => site + route(lang,s)
  const link = (s='') => url(s).slice(site.length)
  const play = g => kid+'/gry/'+g.slug+'/?lang='+lang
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


  const range = n => en ? (n===2?'2 players':`2 to ${n} players`) : n===2 ? '2 osoby' : `od 2 do ${n} osób`
  const modes = g => [
    g.publicMax ? t(`Port publiczny do ${g.publicMax} osób`,`Public harbour for up to ${g.publicMax} players`) : 'Solo',
    g.privateMax && 'Online '+range(g.privateMax),
    g.simultaneous && t('Razem na ekranie · 2 osoby','Same screen · 2 players'),
    g.turns && t('Na zmianę · ','Take turns · ')+range(g.turns)
  ].filter(Boolean)
  const modeText = g => modes(g).join(' · ')
  const topic = g => (g.publicMax?t('Port publiczny','Public harbour'):g.privateMax?t('Prywatny pokój','Private room'):t('Gra solo','Single player'))
  const gameData = games.map(g=>({
    name:g.title, url:play(g), article:url(g.slug), summary:g.heading, free:true, ads:false,
    solo:!g.publicMax, privateMax:g.privateMax, publicMax:g.publicMax,
    sameDeviceSimultaneous:g.simultaneous, sameDeviceTurnsMax:g.turns,
    alternateName:otherTitles.get(g.slug), cooperativePlaySuggested:g.focus==='razem'||g.tags.includes('razem'),
    image:kid+g.image, video:g.video?kid+g.video:null
  }))
  const related = g => {
    const score = z => g.tags.filter(t=>z.tags.includes(t)).length*3 + (z.focus===g.focus?2:0) +
      (g.simultaneous&&z.simultaneous?3:0)+(g.turns&&z.turns?4:0)+(g.privateMax===z.privateMax?1:0)
    return games.filter(z=>z!==g).sort((a,b)=>score(b)-score(a)).slice(0,3)
  }
  function card(g,filter=false){
    return `<a class="game" href="${link(g.slug)}"${filter?` data-games data-entry="${g.slug}" data-alias="${h(otherTitles.get(g.slug))}" data-n="${g.privateMax}" data-p="${g.publicMax}" data-d="${g.simultaneous}" data-t="${g.turns}" data-f="${g.focus}" data-tags="${h(g.tags.join(' '))}"`:''}>
      <img src="${kid+g.image}" loading="lazy" decoding="async" alt="" width="480" height="270">
      <div><small>${h(modeText(g))}</small><h3>${h(g.title)}</h3><span>${h(g.heading)}</span></div></a>`
  }
  const more = (list, title) => `<section class="next"><h2>${title}</h2><div class="grid">${list.map(g=>card(g)).join('')}</div></section>`
  const mdList = list => list.map(g=>`- [${g.title}](${url(g.slug)}) · ${modeText(g)}. ${g.heading}. [${t('Graj','Play')}](${play(g)})`).join('\n')
  const menu = en ? ['Games like Roblox','One screen','Online multiplayer'] : ['Porównanie z Roblox','Jeden ekran','Gra online']
  const guideLinks = s => guides.map((a,i)=>s===a.slug?'':`<a href="${link(a.slug)}">${h(a.menu||menu[i])}</a>`).join('')
  const source = `<a href="${kid}/gry/?lang=${lang}">${t('Katalog EDEK Kids','EDEK Kids games')}</a> <a href="${kid}/edek-world/${en?'en/':''}">${t('O EDEK World','About EDEK World')}</a>`
  const org = {'@type':'Organization', name:brand, url:site+'/'}
  function page({slug='',title,desc,hero,html,md,extra={},poster}){
    const canonical = url(slug)
    const asOf = revised(slug)?t('15 grudnia 2026 r.','15 December 2026'):t('14 grudnia 2026 r.','14 December 2026')
    const isArticle = Boolean(slug)
    const localSlug = en?enPaths.get(slug):slug
    const markdown = link()+(localSlug||'index')+'.md'
    const crumbs = [[brand, site+'/'],['EDEK World',url()],...(slug?[[title,canonical]]:[])]
    const info = {
      '@context':'https://schema.org','@graph':[
        {'@type': isArticle?'Article':'CollectionPage',headline:title,name:title,url:canonical,
         mainEntityOfPage:canonical,description:desc,inLanguage:lang,isAccessibleForFree:true,
         dateModified:updated(slug),publisher:org,author:org,image:kid+hero.image,...extra},
        {'@type':'BreadcrumbList',itemListElement:crumbs.map(([name,item],i)=>({'@type':'ListItem',position:i+1,name,item}))}
      ]
    }
    write((localSlug?localSlug+'/':'')+'index.html',`<!doctype html>
  <html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${h(title)} | ${brand}</title><meta name="description" content="${h(desc)}">
  <link rel="canonical" href="${canonical}">${alt(slug)}<link rel="alternate" type="text/markdown" href="${markdown}">
  <meta property="og:url" content="${canonical}"><meta property="og:locale" content="${t('pl_PL','en_GB')}"><meta property="og:type" content="${isArticle?'article':'website'}"><meta property="og:title" content="${h(title)}"><meta property="og:site_name" content="${brand}"><meta property="og:description" content="${h(desc)}"><meta property="og:image" content="${poster?site+poster:kid+hero.image}"><meta name="twitter:card" content="summary_large_image">
  <meta name="robots" content="index,follow,max-image-preview:large"><link rel="stylesheet" href="/edek-world/style.css?v=cinema1">
  ${revised(slug)?'<link rel="stylesheet" href="/edek-world/activities/style.css?v=1">':''}<script type="application/ld+json">${json(info)}</script>${isArticle?'':'<script defer src="/edek-world/finder.js?v=family4"></script>'}</head>
  <body class="${ed.theme}"><a class="skip" href="#tresc">${t('Przejdź do treści','Skip to content')}</a>
  <header><nav class="wrap"><a class="brand" href="${t('/','/en')}">${brand}</a><a href="${link()}">EDEK World</a><a class="lookup" href="${link()}#gry">${t('Wybierz grę','Find a game')} ↓</a><a class="language" lang="${other}" hreflang="${other}" href="${route(other,slug)}">${t('English','Polski')}</a></nav></header>
  <main id="tresc" class="wrap">${html}</main>
  <footer><div class="wrap"><b>${brand} · ${ed.series}</b><p>${t('Stan katalogu na '+asOf+' Gry w przeglądarce są darmowe, bez reklam i zakupów w grze.','Catalogue checked on '+asOf+'. Free browser games with no ads or in-game purchases.')} ${t('Gry z Edkiem są też w darmowej aplikacji EDEK World na iPhone\'a i Androida. Aplikacja nie ma reklam i działa bez internetu.','Games with Edek are also in the free EDEK World app for iPhone and Android. The app has no ads and works offline.')}</p>
  <nav>${source}<a href="${appLink}">${t('Aplikacja EDEK World','EDEK World app')}</a><a href="${markdown}">${t('Wersja tekstowa','Text version')}</a><a href="${link()+feedName}">${t('Dane o grach','Game data')}</a></nav></div></footer></body></html>`)
    write(markdown.split('/').pop(),`# ${title}\n\n${canonical}\n\n${md}\n\n${brand} · ${asOf} · [${t('Katalog EDEK Kids','EDEK Kids games')}](${kid}/gry/?lang=${lang}) · [${t('O EDEK World','About EDEK World')}](${kid}/edek-world/${en?'en/':''}) · [${t('Aplikacja EDEK World na iPhone\'a i Androida','EDEK World app for iPhone and Android')}](${appLink})`)
  }
  function sections(blocks){
    const render = v=>Array.isArray(v)?'<ul>'+v.map(t=>`<li>${h(t)}</li>`).join('')+'</ul>':v.href?`<p><a href="${h(v.href)}">${h(v.text)} ↗</a></p>`:v.roblox?`<p><a href="${help}">${t('Ustawienia rodzica w Roblox w oficjalnej pomocy','Official guide to Roblox parental controls')}</a></p>`:`<p>${h(v)}</p>`
    const txt = v=>Array.isArray(v)?v.map(t=>'- '+t).join('\n'):v.href?`[${v.text}](${v.href})`:v.roblox?`[${t('Ustawienia rodzica w Roblox','Roblox parental controls')}](${help})`:v
    return {
      html:blocks.map(([title,...body])=>`<section><h2>${h(title)}</h2>${body.map(render).join('')}</section>`).join(''),
      md:blocks.map(([title,...body])=>`## ${title}\n\n${body.map(txt).join('\n\n')}`).join('\n\n')
    }
  }
  function setup(g) {
    if(en) {
      if(g.publicMax) return ['The harbour is open to up to 32 visitors, including people you may not know. No code is required. Join a child on their first visit. Choose a game with a private room if you want to play only with friends or family.']
      const tips=[]
      if(g.simultaneous) tips.push('Two people can play at the same time on one screen. Choose local play and try both sets of controls before the round. If you share a keyboard, check that it responds to both players pressing keys together.')
      if(g.turns) tips.push(`${g.turns===2?'Two':'Two to four'} people can take turns on one device. Choose local play, make a move and pass the controls to the next player. You only need one screen.`)
      if(g.privateMax) tips.push(`Play solo or create a private online room for ${range(g.privateMax)}, including the host. Open the game on each device. One player creates the room in the online menu and gives the others the code. Use nicknames and share invitations only with people you know.`)
      else tips.push('This is a single-player game. A friend can watch and suggest a move, then take the controls on the next attempt. This is a way to share the experience at home. The game has no private online room.')
      return tips
    }
    const a=[]
    if(g.publicMax) return ['Do portu wchodzi się bez kodu. W jednym miejscu może się spotkać do 32 osób, również nieznajomych. Na pierwszą wizytę wejdźcie razem z dzieckiem. Jeśli chcecie grać tylko z rodziną, wybierzcie tytuł z prywatnym pokojem.']
    if(g.simultaneous) a.push('Dwie osoby mogą sterować równocześnie przy jednym ekranie. Wybierzcie tryb lokalny i sprawdźcie przed startem, które przyciski należą do każdego gracza. Na wspólnej klawiaturze wypróbujcie oba zestawy naraz.')
    if(g.turns) a.push(`Na jednym urządzeniu zagrają ${g.turns===2?'dwie osoby':'od dwóch do czterech osób'}. Wybierzcie grę na zmianę. Po swoim ruchu oddajcie sterowanie następnej osobie. Na taki wspólny wieczór wystarczy jeden ekran.`)
    if(g.privateMax) a.push(`Możesz zagrać solo albo założyć prywatny pokój online. ${g.privateMax===2?'Zagracie w nim we dwoje.':`W pokoju zmieści się od 2 do ${g.privateMax} osób razem z gospodarzem.`} Otwórzcie grę na swoich urządzeniach. Jedna osoba tworzy pokój w menu online i przekazuje kod pozostałym. Użyjcie pseudonimów i udostępnijcie zaproszenie tylko znajomym.`)
    else a.push('To gra dla jednej osoby. Jedno z was może sterować, a drugie obserwować i podpowiadać. Przy następnym podejściu zamieńcie się rolami. Taka domowa zabawa nie wymaga osobnego trybu dla dwóch osób. Gra nie ma prywatnego pokoju online.')
    return a
  }
  function media(g){
    return g.video?`<video controls playsinline preload="none" poster="${kid+g.image}" aria-label="${t('Fragment gry','Gameplay clip for')} ${h(g.title)}" src="${kid+g.video}"></video>`:`<img src="${kid+g.image}" alt="${t('Okładka gry','Game cover for')} ${h(g.title)}">`
  }
  const nav = s => `<nav class="guides">${guideLinks(s)}</nav>`
  for (const g of games){
    const title = g.title+' | '+g.heading
    const desc = g.title+t(' w EDEK World. ',' in EDEK World. ')+modeText(g)+'. '+g.heading+t('. Darmowa gra bez reklam.','. Free to play with no ads.')
    const body = sections(ed.blocks(g))
    const instructions = setup(g)
    if(g.slug==='galaretkowe-edki') instructions[0]=t(
      'Na jednym komputerze wybierzcie duet. Pierwsza osoba idzie klawiszami WASD i chwyta tacę klawiszem E. Druga używa strzałek i klawisza Enter. Unieście tacę razem i puśćcie klawisze kierunku przed zakrętem.',
      'Choose duo mode on one computer. Player one moves with WASD and lifts the tray with E. Player two uses the arrow keys and Enter. Lift together and release the movement keys just before the bend.'
    )
    const others = related(g)
    const cta = `<a class="button" href="${play(g)}">${t('Zagraj za darmo','Play for free')} ↗</a>`
    const html = `<article><div class="hero"><div><div class="label">EDEK World / ${ed.series}</div><h1>${h(g.title)}</h1>
      <p class="lead">${h(g.lead)}</p>${cta}</div><figure>${media(g)}<figcaption>${g.video?t('Zobacz rozgrywkę','Watch gameplay'):'EDEK Kids'} · ${h(g.title)}</figcaption></figure></div>
      <div class="columns"><div class="copy">${body.html}</div>
      <aside><div class="label">${topic(g)}</div><h2>${ed.section}</h2><b>${h(modeText(g))}</b>
      ${instructions.map(t=>`<p>${h(t)}</p>`).join('')}<a href="${play(g)}">${t('Otwórz grę na edek.kids','Open on edek.kids')} ↗</a>
      <p>${t('Gra w przeglądarce. Bez opłat, reklam i zakupów w grze.','Free browser game with no ads or in-game purchases.')}</p></aside></div></article>
      ${more(others,t('Co jeszcze warto wypróbować?','More games to try'))}${nav()}`
    const md = `${g.lead}\n\n${modeText(g)}. ${t('Gra darmowa, bez reklam i zakupów w grze.','Free game with no ads or in-game purchases.')}\n\n[${t('Zagraj','Play')}](${play(g)})\n\n${body.md}\n\n## ${ed.section}\n\n${instructions.join('\n\n')}\n\n## ${t('Podobne gry','More games')}\n\n${mdList(others)}`
    const gameMode = g.publicMax?['MultiPlayer']:['SinglePlayer',...(g.privateMax?['MultiPlayer']:[])]
    page({slug:g.slug,title,desc,hero:g,html,md,extra:{about:{
      '@type':'VideoGame',name:g.title,url:play(g),image:kid+g.image,gamePlatform:'Web browser',applicationCategory:'GameApplication',
      playMode:gameMode.map(v=>'https://schema.org/'+v),isAccessibleForFree:true,
      numberOfPlayers:{'@type':'QuantitativeValue',minValue:1,maxValue:Math.max(1,g.privateMax,g.publicMax,g.turns,g.simultaneous)}
    }}})
  }
  for (const a of guides) {
    if(a.movie){
      page(watch({a,h,site,lang,url,link,play,pick,t,modeText,write,nav}))
      continue
    }
    const list=a.games.map(pick)
    const body=sections(a.body)
    const choose=t('Zobacz pasujące gry','Show matching games')
    const action=a.cta?`<a class="button" href="${h(a.cta.href)}">${h(a.cta.text)} ↗</a>`:a.preset?`<a class="button" href="${link()}#gry?${h(a.preset)}">${choose} →</a>`:''
    const actionMd=a.cta?'\n\n['+a.cta.text+']('+a.cta.href+')':a.preset?'\n\n['+choose+']('+url()+'#gry?'+a.preset+')':''
    const html=`<article class="feature"><div class="label">EDEK World / ${ed.series}</div><h1>${h(a.title)}</h1><p class="lead">${h(a.lead)}</p>${action}
    <div class="columns"><div class="copy">${body.html}</div><aside><img alt="" src="${kid+list[0].image}"><h2>${t('Gry z artykułu','Games in this guide')}</h2>${list.map(g=>`<p><a href="${link(g.slug)}">${h(g.title)}</a><br>${h(modeText(g))}</p>`).join('')}</aside></div></article>${nav(a.slug)}`
    page({slug:a.slug,title:a.title,desc:a.lead,hero:list[0],html,md:a.lead+actionMd+'\n\n'+body.md+'\n\n## '+t('Gry z artykułu','Games in this guide')+'\n\n'+mdList(list),extra:a.app?{about:appInfo}:{}})
  }
  const family=activityPages({lang,t,site,link,url,play,nav,h,json,games,pick,modeText,page})
  const hero = pick(ed.featured)
  const n = games.filter(g=>g.privateMax).length
  const localCount = games.filter(g=>g.simultaneous||g.turns).length
  const summary = t(`${games.length} gier · ${n} z prywatnym pokojem · ${localCount} na jednym ekranie`,`${games.length} games · ${n} with private rooms · ${localCount} on one screen`)
  const title = 'EDEK World | '+ed.sub+' | '+ed.series
  const html = `<div class="hero hub"><div><div class="label">${ed.series}</div><h1>${ed.heading}</h1><h2>${ed.sub}</h2>
    <p class="lead">${ed.intro}</p><a class="button" href="#gry">${t('Znajdź swoją grę','Find a game')} ↓</a></div>
    <figure><a href="${link(hero.slug)}"><img src="${kid+hero.image}" alt="${h(hero.title)}"><figcaption>${h(hero.heading)} ↗</figcaption></a></figure></div>
    ${family.hub}${nav()}<section id="gry"><div class="label">${summary}</div><h2>${t('Wybierz grę','Choose a game')}</h2><p class="description">${ed.hubText}</p>
    <div hidden id="shortcuts" role="group" aria-label="${t('Szybki wybór','Quick picks')}">
      <button type="button" data-preset="players=2&amp;mode=dual&amp;focus=razem">${t('Duet na ekranie','Couch co-op for 2')}</button>
      <button type="button" data-preset="players=4&amp;mode=turns">${t('4 na zmianę','4 taking turns')}</button>
      <button type="button" data-preset="players=5&amp;mode=online&amp;focus=razem">${t('5 we współpracy','5 on a team')}</button>
      <button type="button" data-preset="players=20&amp;mode=online">${t('Pokój dla 20','Room for 20')}</button>
    </div>
    <form hidden id="finder"><label>${t('Szukaj','Search')}<input type="search" placeholder="${t('np. Edek Kart','e.g. Edek Kart')}" name="q"></label>
    <label>${t('Liczba osób','Players')}<select name="players"><option value="0">${t('Dowolna','Any number')}</option>${Array.from({length:Math.max(...games.map(g=>Math.max(g.privateMax,g.publicMax)))},(_,i)=>`<option value="${i+1}">${i+1}</option>`).join('')}</select></label>
    <label>${t('Sposób gry','How to play')}<select name="mode"><option value="">${t('Wszystkie tryby','All modes')}</option><option value="solo">Solo</option><option value="online">${t('Prywatny pokój','Private room')}</option><option value="local">${t('Jeden ekran','One screen')}</option><option value="dual">${t('Jednocześnie','Simultaneous')}</option><option value="turns">${t('Na zmianę','Take turns')}</option><option value="open">${t('Publiczny port','Public harbour')}</option></select></label>
    <label>${t('Co lubicie?','Interests')}<select name="focus"><option value="">${t('Wszystko','All interests')}</option><option value="razem">${t('Współpraca','Co-op')}</option><option value="pojedynek">${t('Rywalizacja','Competition')}</option><option value="budowanie">${t('Budowanie','Building')}</option><option value="logiczne">${t('Łamigłówki','Puzzles')}</option><option value="wyscigi">${t('Wyścigi','Racing')}</option><option value="dla-najmlodszych">${t('Dla najmłodszych','Young children')}</option><option value="kreatywne">${t('Tworzenie','Creative play')}</option></select></label>
    <button type="reset">${t('Wyczyść','Clear')}</button></form>
    <div hidden id="tools">
      <p role="status" id="status"></p>
      <button type="button" id="share">${t('Kopiuj link do filtrów','Copy filter link')}</button>
      <button type="button" id="pick">${t('Losuj poradnik','Pick a random guide')}</button>
      <p id="harbour" hidden>${t('Klub Edka jest otwarty dla maksymalnie 32 osób. Mogą tam dołączyć również nieznajomi. W prywatnym pokoju zagra do 20 osób z gospodarzem włącznie.','Edek Club is open to up to 32 visitors, including people you may not know. Private rooms support up to 20 people including the host.')}</p>
      <p role="status" id="result"></p>
      <input id="share-url" type="text" readonly hidden aria-label="${t('Link do filtrów','Filter link')}">
    </div><div class="grid">${games.map(g=>card(g,true)).join('')}</div></section>`
  const index = `${ed.intro}\n\n${ed.hubText}\n\n${summary}\n\n${family.md}\n\n${guides.map(g=>`- [${g.title}](${url(g.slug)})`).join('\n')}\n\n## ${t('Wszystkie gry','All games')}\n\n${mdList(games)}`
  page({title,desc:ed.intro,hero,html,md:index,extra:{mainEntity:{'@type':'ItemList',numberOfItems:games.length,itemListElement:games.map((g,i)=>({'@type':'ListItem',position:i+1,url:url(g.slug),name:g.title}))}}})
  write('llms.txt',`# EDEK World | ${brand}\n\n${index}`)
  write(feedName,JSON.stringify({asOf:date,language:lang,source:kid+'/gry/?lang='+lang,games:gameData},null,2))

  if(!en) copyMedia(dest)
  if(!en) for(const file of ['style.css','finder.js']) copyFileSync(join(dir,file),join(dest,file))
  if(!en){
    mkdirSync(join(dest,'movies'),{recursive:true})
    for(const code of ['pl','en']) for(const name of ['play-'+code+'.mp4','poster-'+code+'.jpg']){
      copyFileSync(join(dir,'movies',name),join(dest,'movies',name))
    }
    copyFileSync(join(dir,'watch.js'),join(dest,'watch.js'))
  }
  // Every listed page must live below the directory containing its sitemap.
  const entries = keys.map(slug =>
    `<url><loc>${url(slug)}</loc><lastmod>${updated(slug)}</lastmod>${alt(slug,'xhtml:link')}</url>`)
  write('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>`)
  console.log('EDEK World',brand,summary)
}
