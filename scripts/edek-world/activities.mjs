import {readFileSync, readdirSync, copyFileSync, mkdirSync} from 'node:fs'
import {join} from 'node:path'
import {fileURLToPath} from 'node:url'

const folder=fileURLToPath(new URL('./activities/',import.meta.url))
const read=file=>readFileSync(join(folder,file),'utf8').trim()
const library=JSON.parse(read('guides.json'))
export const activities=library.filter(g=>g.local)
export function copyMedia(dest){
  const media=join(folder,'media')
  const target=join(dest,'activities')
  mkdirSync(target,{recursive:true})
  for(const name of readdirSync(media)) copyFileSync(join(media,name),join(target,name))
}
export function activityPages({lang,t,site,link,url,play,nav,h,json,games,pick,modeText,page}){
  const en=lang==='en'
  const asset='/edek-world/activities/'
  const jump=g=>g.local?link(g.slug):g.site+(en?'/en':'')+'/edek-world/'+(en?g.path:g.slug)+'/'
  const label=g=>g[lang]
  const links=(id='')=>library.filter(g=>g.id!==id).map(g=>'<a href="'+jump(g)+'">'+h(label(g))+'</a>').join('')
  const toolnav=id=>'<nav class="tasks" aria-label="'+t('Rodzinne granie','Family play')+'">'+links(id)+'</nav>'
  const seats=n=>games.filter(g=>g.privateMax>=n)
  const max=Math.max(...games.map(g=>g.privateMax))
  // No game counts in the answers: games keep arriving (decision of 17 December 2026). Player counts stay.
  const qs=[
    [t('Czy gry są darmowe i bez reklam?','Are the games free and ad-free?'),
     t('Tak. W EDEK World jest mnóstwo darmowych gier przeglądarkowych bez reklam i zakupów, a ciągle dochodzą nowe. W większość zagracie solo, a w wielu można utworzyć prywatny pokój. Gospodarz też zajmuje miejsce.',
       'Yes. EDEK World has lots of free browser games with no ads or purchases, and new ones keep arriving. Most can be played solo, and many let you create a private room. The host takes one seat.')],
    [t('Czy dwoje dzieci zagra na jednym komputerze?','Can two children play on one computer?'),
     t('Tak. W wielu grach obie osoby sterują jednocześnie, a w kilku innych przekazują sobie sterowanie. W Galaretkowych Edkach wspólnie niesiecie tacę, a w EDEK Kart ścigacie się ze sobą.',
       'Yes. Two people can play at once in many games and take turns in several others. In Jelly Eds you carry a tray together. In EDEK Kart you race against each other.')],
    [t('Co wybrać dla trzech lub pięciu osób?','Which games can three or five people play?'),
     t('Prywatny pokój dla trzech albo pięciu osób ma wiele gier. W Wielkiej ucieczce każdy potrzebuje własnego urządzenia. Jeśli macie tylko jeden telefon dla trójki, spróbujcie na zmianę zbudować wieżę w Mistrzu Wieży.',
       'Many games have private rooms for three or five players. In The Great Escape each player needs a device. For three people with one phone, take turns building a tower in Tower Master.')],
    [t('Czy cała klasa może grać w swoim gronie?','Can a class play privately?'),
     t('Do prywatnego pokoju wejdzie najwyżej '+max+' osób. Większą grupę podzielcie na osobne pokoje lub rundy. Port w Klubie Edka jest publiczny. Mieści do '+pick('klub-edka').publicMax+' osób i możecie tam spotkać nieznajomych.',
       'A private room holds up to '+max+' players. For larger groups, split into rooms or rounds. Edek Club is a public harbour for up to '+pick('klub-edka').publicMax+' visitors, including people you may not know.')]
  ]
  const faqTitle=t('Pytania rodziców','Questions from parents')
  const hub='<section class="family-start"><h2>'+t('Na czym dzisiaj gracie?','What are you playing on?')+'</h2>'+toolnav('')+
    '<details><summary>'+faqTitle+' · '+t('ekrany i liczba graczy','screens and player counts')+'</summary><dl>'+qs.map(([q,a])=>'<dt>'+h(q)+'</dt><dd>'+h(a)+'</dd>').join('')+'</dl></details></section>'
  const md='## '+faqTitle+'\n\n'+qs.map(([q,a])=>'### '+q+'\n\n'+a).join('\n\n')+'\n\n'+library.map(g=>'- ['+label(g)+']('+(g.local?site:'')+jump(g)+')').join('\n')
  // Only the reviewed paragraphs, lists, images and tables used by these guides.
  const inline=s=>h(s).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\[([^\]]+)\]\((https:\/\/[^)]+)\)/g,'<a href="$2">$1</a>')
  function render(s){
    if(s.startsWith('## ')) return '<h2>'+inline(s.slice(3))+'</h2>'
    if(s.startsWith('![')){
      const [,alt,pic]=s.match(/^!\[(.+?)\]\(([\w.-]+\.jpg)\)$/)
      return '<figure><img loading="lazy" decoding="async" alt="'+h(alt)+'" src="'+asset+pic+'"><figcaption>'+h(alt)+'</figcaption></figure>'
    }
    if(s.startsWith('|')){
      const [titles,,...rows]=s.split('\n')
      const row=(line,tag)=>'<tr>'+line.slice(1,-1).split('|').map(v=>'<'+tag+(tag==='th'?' scope="col"':'')+'>'+inline(v.trim())+'</'+tag+'>').join('')+'</tr>'
      return '<div class="game-table" role="region" aria-label="'+t('Gry i tryby','Games and modes')+'" tabindex="0"><table><thead>'+row(titles,'th')+'</thead><tbody>'+rows.map(r=>row(r,'td')).join('')+'</tbody></table></div>'
    }
    if(/^(- |1\. )/.test(s)){
      const tag=s.startsWith('- ')?'ul':'ol'
      return '<'+tag+'>'+s.split('\n').map(l=>'<li>'+inline(l.replace(/^(- |\d+\. )/,''))+'</li>').join('')+'</'+tag+'>'
    }
    return '<p>'+inline(s)+'</p>'
  }
  for(const a of activities){
    const text=read(a.id+'-'+lang+'.md').replaceAll('\r','')
    const [head,lead,...parts]=text.split(/\n\n+/)
    const title=head.slice(2)
    const panel=['plan','keys'].includes(a.id)
    const hero=pick(a.hero)
    const set=a.id==='plan'?seats(6):a.games.map(pick)
    const note=t('Gry i liczba miejsc','Games and player counts')
    const list='<aside><h2>'+note+'</h2>'+set.map(g=>'<p><a href="'+link(g.slug)+'">'+h(g.title)+'</a><br>'+h(modeText(g))+'</p>').join('')+'</aside>'
    let widget='',download='',extra=''
    if(panel){
      widget=read(a.id+'-'+lang+'.html')
      if(a.id==='plan'){
        const data=Object.fromEntries(a.games.map(slug=>{
          const g=pick(slug)
          return [slug,{name:g.title,url:play(g),article:url(slug),privateMax:g.privateMax}]
        }))
        widget+='<script id="choices" type="application/json">'+json(data)+'</script>'
      }else{
        const pdf=asset+'keyboard-'+lang+'.pdf'
        const caption=t('Pobierz ściągę na klawiaturę','Download the keyboard guide')+' · PDF'
        download='<p><a href="'+pdf+'">'+caption+'</a></p>'
        extra='\n\n['+caption+']('+site+pdf+')'
      }
      widget+='<script defer src="'+asset+a.id+'.js?v=1"></script>'
    }
    const intro='<div class="label">EDEK World / '+h(label(a))+'</div><h1>'+h(title)+'</h1>'
    const before=a.id==='plan'?t('Podaj liczbę graczy i urządzeń. Podzielimy grupę na pokoje i rundy. Wlicz gospodarza, jeśli gra.','Enter the number of people and devices to plan rooms and rounds. Include the host if they play.'):lead
    const html='<article class="activity">'+intro+'<div class="lead">'+inline(before)+'</div>'+download+widget+
      '<div class="columns"><div class="story">'+(a.id==='plan'?render(lead):'')+parts.map(render).join('')+'</div>'+list+'</div></article>'+toolnav(a.id)+nav()
    const article= [lead,...parts].join('\n\n').replace(/!\[([^\]]+)\]\(([^)]+)\)/g,(_,cap,pic)=>'!['+cap+']('+site+asset+pic+')')
    page({slug:a.slug,title,desc:before.replace(/\[([^\]]+)\]\([^)]+\)/g,'$1').replaceAll('**',''),hero,html,md:article+extra+'\n\n## '+note+'\n\n'+set.map(g=>'- ['+g.title+']('+url(g.slug)+') · '+modeText(g)).join('\n')})
  }
  return {hub,md}
}
