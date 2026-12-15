// Real game recordings. Both language cuts use precisely the same chapter boundaries.
const segments = [
  [0,'wielka-ucieczka','Pięć robotów przemyka między zabawkami, kotem i odkurzaczem.','Five robots dodge a cat and a vacuum among the toys.'],
  [4,'kanapa','Dwa roboty obracają kanapę przy drzwiach.','Two robots turn a sofa at the door.'],
  [7,'wyspy-przyjazni','Dwoje graczy skacze między wyspami.','Two players jump between islands.'],
  [10,'edek-kart','Gokarty ścigają się nocą po mokrych ulicach.','Karts race through wet streets at night.'],
  [14,'edek-szczyt','Dwie postacie związane liną wspinają się po ośnieżonych skałach.','Two climbers tied together scale snowy ledges.'],
  [18,'ostatni-na-tratwie','Przez drewnianą tratwę przetacza się fala.','A wave rolls across a wooden raft.'],
  [22,'traktor-edka','Zielony traktor wycina pas w łanie pszenicy.','A green tractor cuts a path through a field of wheat.'],
  [27,'galaretkowe-edki','Dwoje graczy przenosi deser na tacy. Na mecie sypie się konfetti.','Two players carry a jelly on a tray. Confetti falls as they reach the star.']
]
export const moviePL = {
  slug:'film-z-rozgrywki',menu:'▶ Film z gier', title:'8 gier EDEK World w 32 sekundy',
  lead:'Obejrzyj fragmenty ośmiu darmowych gier bez reklam. Wybierz scenę i otwórz grę w przeglądarce. Cztery ujęcia pokazują tryb dla dwóch graczy na jednym komputerze.',
  games:segments.map(x=>x[1]), movie:true
}
export const movieEN = {
  ...moviePL,path:'gameplay', menu:'▶ Gameplay', title:'8 EDEK World games in 32 seconds',
  lead:'Watch eight free browser games with no ads. Pick a scene and play the game. Four clips show two characters controlled on one keyboard.'
}
export function watch({a,h,site,lang,url,link,play,pick,t,modeText,write,nav}){
  const base=url(a.slug)
  const src='/edek-world/movies/play-'+lang+'.mp4'
  const poster='/edek-world/movies/poster-'+lang+'.jpg'
  const captions=link()+'captions.vtt'
  const entries=segments.map(([start,id,pl,en],i)=>({
    start,end:segments[i+1]?.[0]??32,game:pick(id),desc:t(pl,en),time:'0:'+String(start).padStart(2,'0')
  }))
  const stamp=sec=>'00:00:'+String(sec).padStart(2,'0')+'.000'
  write('captions.vtt','WEBVTT\n\n'+entries.map(e=>stamp(e.start)+' --> '+stamp(e.end-1).replace('.000','.950')+'\n'+e.desc).join('\n\n'))
  const video={
    '@type':'VideoObject',name:a.title,description:a.lead,inLanguage:lang,
    isAccessibleForFree:true,contentUrl:site+src,thumbnailUrl:site+poster,url:base,
    duration:'PT32S',uploadDate:'2026-12-14',
    hasPart:entries.map(e=>({'@type':'Clip',name:e.game.title,startOffset:e.start,endOffset:e.end,url:base+'?t='+e.start})),
    transcript:entries.map(e=>e.game.title+'. '+e.desc).join(' ')
  }
  const html=`<article class="cinema"><div class="label">EDEK World / ${t('Film z rozgrywki','Gameplay')}</div>
    <h1>${h(a.title)}</h1>
    <div class="cinema-board">
      <div>
        <video id="film" controls controlsList="noremoteplayback" playsinline preload="metadata" width="1280" height="720" src="${src}" poster="${poster}" aria-label="${h(a.title)}">
          <track kind="captions" src="${captions}" srclang="${lang}" label="${t('Polski','English')}">
          <a href="${src}">MP4</a>
        </video>
        <div class="currently" hidden>
          <div><small>${t('Gra na ekranie','On screen')}</small><strong id="current-game"></strong></div>
          <a class="button" id="start-game" href="${play(entries[0].game)}">${t('Zagraj','Play now')} ↗</a>
        </div>
        <div class="film-controls" hidden>
          <button type="button" id="one-scene">${t('Tylko ta scena','Just this scene')}</button>
          <button type="button" id="all-scenes">${t('Cały film od początku','Watch all from the start')}</button>
        </div>
      </div>
      <nav class="moments" aria-label="${t('Wybierz scenę','Choose a scene')}">
        ${entries.map(e=>`<a href="?t=${e.start}" data-sec="${e.start}" data-play="${play(e.game)}"><time datetime="PT${e.start}S">${e.time}</time> <b>${h(e.game.title)}</b></a>`).join('')}
      </nav>
    </div>
    <p class="lead">${h(a.lead)}</p>
    <p>${t('Wybierz tytuł na liście, żeby zatrzymać film na końcu tej sceny. Przycisk gry pozostanie przy wybranym tytule.','Choose a title in the scene list to pause at the end of that clip. The play link will stay on your chosen game.')}</p>
    <p><a href="${link('jak-wybrac-tryb-gry')}">${t('Który przycisk w menu włącza grę we dwoje?','Which menu option starts a two-player game?')}</a></p>
    <h2>${t('Znajdź grę z filmu','Find a game from the video')}</h2>
    <ol class="film-list">${entries.map(e=>`<li><div><h3><a href="${link(e.game.slug)}">${h(e.game.title)}</a></h3><p>${h(e.desc)}</p><small>${h(modeText(e.game))}</small></div><a href="${play(e.game)}">${t('Zagraj','Play')} ↗</a></li>`).join('')}</ol>
    <p>${t('Film pokazuje wersje przeglądarkowe. Na jednej klawiaturze sterowano dwiema postaciami w grach Wnosimy razem!, Wyspy Przyjaźni, EDEK Szczyt i Galaretkowe Edki. W pozostałych ujęciach na ekranie mogą być też postacie sterowane przez grę.','This footage comes from the browser games. Two characters share a keyboard in Carry Crew!, Friendship Islands, Edek Summit and Jelly Eds. Other clips may include computer-controlled characters.')}</p>
    <p>${t('Muzyka instrumentalna','Instrumental music')} · Tiny Travellers</p>
  </article>${nav(a.slug)}<script defer src="/edek-world/watch.js?v=2"></script>`
  const md=a.lead+'\n\n[MP4]('+site+src+')\n\n'+entries.map(e=>`## ${e.time}  ${e.game.title}\n\n${e.desc} ${modeText(e.game)}.\n\n[${t('Graj','Play')}](${play(e.game)}) · [${t('Poradnik','Guide')}](${url(e.game.slug)})`).join('\n\n')
  return {slug:a.slug,title:a.title,desc:a.lead,hero:pick(a.games[0]),html,md,extra:{'@type':'WebPage',image:site+poster,mainEntity:video},poster}
}
