(() => {
  const film = document.getElementById('film')
  const rows = [...document.querySelectorAll('.moments a')]
  const title = document.getElementById('current-game')
  const play = document.getElementById('start-game')
  const lang = document.querySelector('a.language')
  const translation = lang.getAttribute('href')
  let selected
  function highlight() {
    const current = rows.filter(r=>Number(r.dataset.sec)<=film.currentTime).pop() || rows[0]
    if (selected === current) return
    selected?.removeAttribute('aria-current')
    current.setAttribute('aria-current','true')
    selected = current
    title.textContent=current.querySelector('b').textContent
    play.href=current.dataset.play
    lang.href=translation+'?t='+current.dataset.sec
    document.querySelector('.currently').hidden=false
  }
  function seek(sec,shouldPlay) {
    if(!Number.isFinite(sec) || sec<0 || sec>=32) return
    film.currentTime=sec
    highlight()
    if(shouldPlay) film.play().catch(()=>film.focus())
  }
  function start() {
    const sec = Number(new URLSearchParams(location.search).get('t'))
    if(sec>0 && sec<32) seek(sec,false)
    highlight()
  }
  rows.forEach(r=>r.addEventListener('click',event=>{
    if(event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey) return
    event.preventDefault()
    const sec = Number(r.dataset.sec)
    history.replaceState(null,'','?t='+sec)
    seek(sec,true)
    if(matchMedia('(max-width:780px)').matches) film.scrollIntoView({block:'start'})
  }))
  for (const type of ['timeupdate','seeked','pause','play']) film.addEventListener(type,highlight)
  if(film.readyState>=1) start()
  else film.addEventListener('loadedmetadata',start,{once:true})
})()
