(() => {
  const film = document.getElementById('film')
  const rows = [...document.querySelectorAll('.moments a')]
  const title = document.getElementById('current-game')
  const play = document.getElementById('start-game')
  const lang = document.querySelector('a.language')
  const translation = lang.getAttribute('href')
  const again = document.getElementById('one-scene')
  const all = document.getElementById('all-scenes')
  const en = document.documentElement.lang === 'en'
  let selected, bound = null, frame = 0

  function highlight(row) {
    if (selected === row) return
    selected?.removeAttribute('aria-current')
    row.setAttribute('aria-current','true')
    selected = row
    title.textContent=row.querySelector('b').textContent
    play.href=row.dataset.play
    play.setAttribute('aria-label',(en?'Play ':'Zagraj w ')+title.textContent)
    lang.href=translation+'?t='+row.dataset.sec
    document.querySelector('.currently').hidden=false
    document.querySelector('.film-controls').hidden=false
  }
  function stop(){
    cancelAnimationFrame(frame)
    frame=0
    bound=null
  }
  function update(){
    if (bound) {
      if(film.currentTime >= bound.end - .085){
        const t=bound.end-.085
        stop()
        film.pause()
        film.currentTime=t
      }
      return
    }
    const row=rows.filter(r=>Number(r.dataset.sec)<=film.currentTime).pop() || rows[0]
    highlight(row)
  }
  function tick(){
    update()
    if(bound && !film.paused) frame=requestAnimationFrame(tick)
  }
  function startTick(){
    cancelAnimationFrame(frame)
    if(bound) frame=requestAnimationFrame(tick)
  }
  function choose(row,only,run){
    stop()
    film.pause()
    highlight(row)
    const start=Number(row.dataset.sec)
    if (only) bound={start,end:Number(rows[rows.indexOf(row)+1]?.dataset.sec || 32)}
    film.currentTime=start
    if(run) film.play().catch(()=>{if(film.paused) film.focus()})
  }
  function clip(row){
    history.replaceState(null,'','?t='+row.dataset.sec)
    choose(row,true,true)
  }
  function start(){
    const t=Number(new URLSearchParams(location.search).get('t'))
    const time=t>=0 && t<32 ? t : 0
    film.currentTime=time
    update()
  }
  rows.forEach(row=>row.addEventListener('click',event=>{
    if(event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey) return
    event.preventDefault()
    clip(row)
    if(matchMedia('(max-width:780px)').matches) film.scrollIntoView({block:'start'})
  }))
  again.addEventListener('click',()=>clip(selected))
  all.addEventListener('click',()=>{
    history.replaceState(null,'',location.pathname)
    choose(rows[0],false,true)
  })
  film.addEventListener('seeking',()=>{
    // A seek outside the chosen scene returns to continuous playback.
    if(bound && (film.currentTime<bound.start-.01||film.currentTime>bound.end+.01)) stop()
  })
  film.addEventListener('playing',startTick)
  film.addEventListener('ended',update)
  for(const type of ['timeupdate','seeked','pause','play']) film.addEventListener(type,update)
  if(film.readyState>=1) start()
  else film.addEventListener('loadedmetadata',start,{once:true})
})()
