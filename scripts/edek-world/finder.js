(() => {
  const form = document.getElementById('finder')
  if (!form) return
  const get = id => document.getElementById(id)
  const en = document.documentElement.lang === 'en'
  const t = (pl, english) => en ? english : pl
  const normalize = s => s.toLowerCase().replaceAll('ł','l').normalize('NFD').replace(/\p{Diacritic}/gu,'')
  const games = Array.from(document.querySelectorAll('[data-games]'), card => {
    const {n,p,d,t,f,tags,alias} = card.dataset
    return {card, privateMax:+n, publicMax:+p, duo:+d, turns:+t,
      interests:[f,...tags.split(' ')], keywords:normalize(card.textContent+' '+(alias||''))}
  })
  const presets = Array.from(document.querySelectorAll('[data-preset]'))
  const status = get('status')
  const result = get('result')
  const share = get('share')
  const pick = get('pick')
  const fallback = get('share-url')
  const locale = document.querySelector('a.language')
  const alt = locale.getAttribute('href')
  // Only known menu options can leave the page. Free text stays in the search box.
  const fields = ['players','mode','focus']
  const menu = name => form.elements.namedItem(name)
  function apply(params) {
    for(const field of fields) {
      const el = menu(field)
      const value = params.get(field)
      el.value = Array.from(el.options).some(o=>o.value===value) ? value : el.options[0].value
    }
    const selected = games.find(g=>g.card.dataset.entry===params.get('entry'))
    menu('q').value=selected?.card.querySelector('h3').textContent||''
  }
  function encoded() {
    const qs = new URLSearchParams()
    for(const field of fields) {
      const el = menu(field)
      if(el.selectedIndex>0) qs.set(field,el.value)
    }
    return qs.size ? '#gry?'+qs.toString() : '#gry'
  }
  const parse = hash => new URLSearchParams(hash.startsWith('#gry?') ? hash.slice(5) : '')
  let candidates = []
  function filter() {
    const {q,players,mode,focus} = Object.fromEntries(new FormData(form))
    const count = Number(players)
    const words = normalize(q.trim()).split(/\s+/)
    const fits = cap => cap>0 && count!==1 && cap>=count
    candidates = []
    let visible=0
    for(const g of games) {
      const match = {
        solo:!g.publicMax && count<=1, online:fits(g.privateMax), open:g.publicMax>0 && g.publicMax>=count,
        dual:fits(g.duo), turns:fits(g.turns), local:fits(g.duo)||fits(g.turns)
      }
      const modeOk = mode ? match[mode] : count===1 ? match.solo : match.solo||match.online||match.local||match.open
      g.card.hidden=!(modeOk && (!focus||g.interests.includes(focus)) && words.every(s=>g.keywords.includes(s)))
      if(!g.card.hidden) {
        visible++
        if(!g.publicMax || mode==='open') candidates.push(g.card)
      }
    }
    const onlineTooLarge = count>20 && mode==='online'
    const noMatches = onlineTooLarge ? t('Prywatne pokoje mają do 20 miejsc. Podzielcie się na dwie grupy.','Private rooms hold up to 20 players. Try two smaller groups.') :
      t('Brak gier z takim wyborem. Zmień liczbę osób lub wyczyść filtry.','No games match. Change the number of players or clear the filters.')
    status.textContent=visible ? t('Znalezione gry · ','Games found · ')+visible : noMatches
    const warn=get('harbour')
    warn.hidden=!(visible && (mode==='open'||count>20))
    pick.hidden=!candidates.length
    share.hidden=!visible
    share.textContent=q.trim()?t('Kopiuj filtry bez tekstu','Copy filters without text'):t('Kopiuj link do filtrów','Copy filter link')
    fallback.hidden=true
    result.textContent=''
    const code=encoded()
    const match=q.trim() && visible===1 && games.find(g=>!g.card.hidden)
    locale.href=match ? alt+code+(code==='#gry'?'?':'&')+'entry='+encodeURIComponent(match.card.dataset.entry) : alt+(code==='#gry'?'':code)
    for(const preset of presets) preset.setAttribute('aria-pressed',!q.trim() && '#gry?'+preset.dataset.preset===code?'true':'false')
  }
  function showResults() {
    if(matchMedia('(max-width:680px)').matches) {
      get('tools').scrollIntoView({block:'start'})
      return
    }
    get('shortcuts').scrollIntoView({block:'start'})
  }
  function restore() {
    if(!location.hash.startsWith('#gry?')) return
    apply(parse(location.hash))
    filter()
    showResults()
  }
  // Update a previous shared selection when it changes. Skip typing to preserve privacy.
  function changed() {
    filter()
    if(location.hash.startsWith('#gry?')) history.replaceState(null,'',encoded())
  }
  form.addEventListener('submit',e=>e.preventDefault())
  form.addEventListener('input',changed)
  form.addEventListener('reset',()=>setTimeout(changed,0))
  presets.forEach(b=>b.addEventListener('click',()=>{apply(new URLSearchParams(b.dataset.preset));changed();showResults()}))
  pick.addEventListener('click',()=>{
    if(candidates.length) location.assign(candidates[Math.floor(Math.random()*candidates.length)].href)
  })
  share.addEventListener('click',async()=>{
    const url=location.origin+location.pathname+encoded()
    try {
      await navigator.clipboard.writeText(url)
      result.textContent=t('Link skopiowany. Zawiera tylko wybór z list.','Copied. The link only includes menu selections.')
    } catch {
      fallback.value=url
      fallback.hidden=false
      fallback.focus()
      fallback.select()
      result.textContent=t('Skopiuj zaznaczony link.','Copy the selected link.')
    }
  })
  form.hidden=false
  get('tools').hidden=false
  get('shortcuts').hidden=false
  window.addEventListener('pageshow',filter)
  window.addEventListener('hashchange',restore)
  filter()
  restore()
})()
