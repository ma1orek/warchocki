/* warchocki.pl: zgoda na Google Analytics (2.01.2027). Jeden plik dla stron React i statycznych wersji językowych.
   Plik public/zgoda.js jest GENEROWANY: źródło scripts/zgoda.src.js, teksty scripts/lang/zgoda.json, polecenie node scripts/build-zgoda.mjs.
   Bez kliknięcia „Zgadzam się” nic nie jest pobierane z Google i nie powstają pliki cookie. Decyzja: localStorage warchocki_zgoda.
   Zmiana decyzji: dowolny element z atrybutem data-zgoda (stopka, polityka prywatności). */
(function () {
  'use strict'
  var ID = 'G-5WJ0SLHCZV', KEY = 'warchocki_zgoda', T = __TEKSTY__
  var W = window, D = document, started = false
  function choice() { try { return localStorage.getItem(KEY) } catch (e) { return null } }
  function save(v) { try { localStorage.setItem(KEY, v) } catch (e) { /* bez pamięci: pytamy przy następnym wejściu */ } }
  function clearCookies() {
    D.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim()
      if (!/^_ga(?:_|$)|^_gid$|^_gat/.test(n)) return
      ;['', '; domain=' + location.hostname, '; domain=.' + location.hostname.replace(/^www\./, '')].forEach(function (d) { D.cookie = n + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + d })
    })
  }
  function start() {
    W['ga-disable-' + ID] = false
    if (started) return
    started = true
    W.dataLayer = W.dataLayer || []
    W.gtag = function () { W.dataLayer.push(arguments) }
    W.gtag('js', new Date()); W.gtag('config', ID)
    var s = D.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID; D.head.appendChild(s)
  }
  function stop() { W['ga-disable-' + ID] = true; clearCookies() }
  function lang() {
    var p = location.pathname.split('/')[1].toLowerCase(), h = (D.documentElement.lang || '').toLowerCase()
    function has(k) { return Object.prototype.hasOwnProperty.call(T, k) }
    return has(p) ? p : has(h) ? h : has(h.split('-')[0]) ? h.split('-')[0] : 'pl'
  }
  function close() { var b = D.getElementById('zgoda'); if (b) b.remove() }
  function decide(ok) { save(ok ? 'granted' : 'denied'); close(); if (ok) start(); else stop() }
  function open(focus) {
    close()
    var code = lang(), t = T[code], box = D.createElement('section')
    box.id = 'zgoda'; box.lang = code; box.setAttribute('aria-label', t[4])
    if (/^(?:ar|he)$/.test(code)) box.dir = 'rtl'
    box.style.cssText = 'position:fixed;z-index:2147483000;inset-inline-start:16px;bottom:16px;width:min(420px,calc(100vw - 32px));box-sizing:border-box;padding:18px;background:#0b0b0b;color:#f2f2f2;border:1px solid rgba(255,255,255,.28);font:15px/1.5 "Space Grotesk",system-ui,-apple-system,"Segoe UI",Roboto,sans-serif'
    var p = D.createElement('p'); p.style.cssText = 'margin:0 0 14px;color:#f2f2f2;font:inherit'; p.textContent = t[0] + ' '
    var a = D.createElement('a'); a.href = code === 'pl' ? '/polityka-prywatnosci' : '/en/privacy-policy'; a.textContent = t[3]; a.style.cssText = 'color:#fff;text-decoration:underline;text-underline-offset:3px'
    p.appendChild(a); box.appendChild(p)
    var row = D.createElement('div'); row.style.cssText = 'display:grid;grid-template-columns:1fr 1fr;gap:10px'
    ;[[t[2], false], [t[1], true]].forEach(function (x) {
      var b = D.createElement('button'); b.type = 'button'; b.textContent = x[0]
      b.style.cssText = 'min-height:46px;padding:10px 12px;background:#fff;color:#000;border:1px solid #fff;border-radius:0;font-family:inherit;font-size:15px;font-weight:600;line-height:1.2;cursor:pointer'
      b.addEventListener('click', function () { decide(x[1]) }); row.appendChild(b)
    })
    box.appendChild(row); D.body.appendChild(box)
    if (focus) row.firstChild.focus()
  }
  D.addEventListener('click', function (e) { var el = e.target && e.target.closest && e.target.closest('[data-zgoda]'); if (el) { e.preventDefault(); open(true) } })
  var c = choice()
  if (c === 'granted') { if (D.readyState === 'complete') start(); else W.addEventListener('load', start) }
  else { stop(); if (c !== 'denied') open(false) }
})()
