(() => {
  const form = document.getElementById('finder')
  const cards = [...document.querySelectorAll('[data-games]')]
  const status = document.getElementById('status')
  const normalize = s => s.toLowerCase().replaceAll('ł','l').normalize('NFD').replace(/\p{Diacritic}/gu,'')
  function filter() {
    const {q,players,mode,focus} = Object.fromEntries(new FormData(form))
    const count = Number(players)
    const words = normalize(q.trim()).split(/\s+/)
    let visible = 0
    for(const card of cards) {
      const {n,p,d,t,f,tags} = card.dataset
      const fits = cap => Number(cap)>0 && count!==1 && Number(cap)>=count
      const match = {
        solo:!Number(p)&&count<=1, online:fits(n), open:Number(p)>0&&Number(p)>=count,
        dual:fits(d), turns:fits(t), local:fits(d)||fits(t)
      }
      const modeOk = mode ? match[mode] : count===1 ? match.solo : match.solo||match.online||match.local||match.open
      const focusOk = !focus || f===focus || tags.split(' ').includes(focus)
      card.hidden = !(modeOk && focusOk && words.every(s=>normalize(card.textContent).includes(s)))
      if(!card.hidden) visible++
    }
    const en = document.documentElement.lang === 'en'
    if (en) status.textContent = visible ? 'Games found · '+visible : 'No games match. Change the number of players or clear the filters.'
    else status.textContent = visible ? 'Znalezione gry · '+visible : 'Brak gier z takim wyborem. Zmień liczbę osób lub wyczyść filtry.'
  }
  form.addEventListener('submit',e=>e.preventDefault())
  form.addEventListener('input',filter)
  form.addEventListener('reset',()=>setTimeout(filter,0))
  form.hidden=false
  window.addEventListener('pageshow',filter)
  filter()
})()
