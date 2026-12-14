import { motion, useInView, useReducedMotion } from 'framer-motion'
import { useEffect, useRef } from 'react'
import useIsMobile from '../hooks/useIsMobile'
import { useT } from '../lib/i18n'
import './edek-episodes.css'

function Preview({ clip, path, title }: { clip: string; path: string; title: string }) {
  const game = path.startsWith('gry/')
  const ref = useRef<HTMLVideoElement>(null)
  const inView = useInView(ref, { amount: 0.6 })
  const reduced = useReducedMotion()
  const src = '/edek-kids/' + clip

  useEffect(() => {
    const video = ref.current
    if (!video || !inView || reduced) return
    // Play a single silent preview, then reveal the cover again.
    video.play().catch(() => {})
    return () => video.pause()
  }, [inView, reduced])

  function replay() {
    if (!reduced && ref.current?.paused) ref.current.play().catch(() => {})
  }

  return (
    <a className={game ? 'edek-episode edek-game' : 'edek-episode'} href={`https://edek.kids/${path}/`}
      hrefLang={game ? undefined : 'pl'}
      onMouseEnter={replay} onFocus={replay}>
      <video ref={ref} muted playsInline preload="none" aria-hidden="true" tabIndex={-1}
        src={src + '.mp4'} poster={src + '.jpg'} width={game ? 576 : 288} height={game ? 324 : 512}
        onEnded={e => e.currentTarget.load()} />
      <span>
        <svg aria-hidden="true" width="12" height="14" viewBox="0 0 12 14" fill="currentColor">
          <path d="M1 1L11 7L1 13Z" />
        </svg>
        {title}
      </span>
    </a>
  )
}

export default function EdekDlaKazdego() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const m = useIsMobile()
  const { t, locale } = useT()

  // The mobile layout above the channel changes height just after the initial hash scroll.
  useEffect(() => {
    if (window.location.hash !== '#edek-kids') return
    const frame = requestAnimationFrame(() => {
      document.getElementById('edek-kids')?.scrollIntoView({ behavior: 'instant' })
    })
    return () => cancelAnimationFrame(frame)
  }, [m])

  return (
    <section style={{ position: 'relative', padding: m ? '80px 0' : '120px 0', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
      <div style={{ maxWidth: 1400, margin: '0 auto', padding: m ? '0 20px' : '0 48px' }}>
        <div ref={ref} style={{ display: 'grid', gridTemplateColumns: m ? '1fr' : '1fr 1fr', gap: m ? 40 : 80, alignItems: 'center' }}>
          {/* Image first on mobile */}
          {m && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}>
              <img src="/edek-dla-kazdego.webp" alt="Edek z ludźmi" width={897} height={978} loading="lazy" decoding="async" style={{ width: '100%', height: 'auto' }} />
            </motion.div>
          )}

          <motion.div initial={{ opacity: 0, x: m ? 0 : -40 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8 }}>
            <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.62)', marginBottom: 16 }}>{t('edekTag')}</p>
            <h2 style={{ fontSize: m ? 32 : 'clamp(28px, 4vw, 52px)', fontWeight: 700, letterSpacing: '-0.03em', marginBottom: 24, lineHeight: 1.1 }}>
              {t('edekTitle1')}<br />{t('edekTitle2')}
            </h2>
            <p style={{ fontSize: m ? 15 : 17, lineHeight: 1.8, color: 'rgba(255,255,255,0.62)', marginBottom: 24, maxWidth: 500 }}>
              {t('edekP1')}
            </p>
            <p style={{ fontSize: m ? 15 : 17, lineHeight: 1.8, color: 'rgba(255,255,255,0.62)', marginBottom: 24, maxWidth: 500 }}>
              {t('edekP2')}
            </p>
            <p style={{ fontSize: m ? 15 : 17, lineHeight: 1.8, color: 'rgba(255,255,255,0.62)', maxWidth: 500 }}>
              {t('edekP3')}
            </p>

            <div style={{ display: 'flex', gap: m ? 20 : 32, marginTop: 32, paddingTop: 24, borderTop: '1px solid rgba(255,255,255,0.08)', flexWrap: 'wrap' }}>
              {[
                { val: '5-95', label: t('edekStat1') },
                { val: '∞', label: t('edekStat2') },
                { val: '0', label: t('edekStat3') },
              ].map((s) => (
                <div key={s.label}>
                  <div style={{ fontSize: m ? 22 : 28, fontWeight: 700, color: '#fff' }}>{s.val}</div>
                  <div style={{ fontSize: 10, fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.62)', marginTop: 4 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Image on desktop */}
          {!m && (
            <motion.div initial={{ opacity: 0, x: 40 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8, delay: 0.2 }}>
              <img src="/edek-dla-kazdego.webp" alt="Edek z ludźmi" width={897} height={978} loading="lazy" decoding="async" style={{ width: '100%', height: 'auto' }} />
            </motion.div>
          )}
        </div>

        <aside id="edek-kids" aria-labelledby="edek-kids-title" className="edek-episodes">
          <div>
            <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#ffcf47' }}>
              {t('navKids')}
            </p>
            <h3 id="edek-kids-title">
              <a href="https://edek.kids/" aria-label="EDEK Kids">
                <svg aria-hidden="true" viewBox="-8 -8 454 254">
                  <defs>
                    <filter id="edek-keyline" x="-10%" y="-10%" width="120%" height="120%" colorInterpolationFilters="sRGB">
                      <feComponentTransfer in="SourceAlpha" result="shape"><feFuncA type="linear" slope="7" intercept="-4.4" /></feComponentTransfer>
                      <feMorphology in="shape" operator="dilate" radius="4.65" result="wide" />
                      <feFlood floodColor="white" result="white" />
                      <feComposite in="white" in2="wide" operator="in" result="outline" />
                      <feComposite in="SourceGraphic" in2="shape" operator="in" result="clean" />
                      <feMerge><feMergeNode in="outline" /><feMergeNode in="clean" /></feMerge>
                    </filter>
                  </defs>
                  <image href="/edek-kids/logo.png" width="438" height="238" filter="url(#edek-keyline)" />
                </svg>
              </a>
            </h3>
            <p style={{ fontSize: m ? 15 : 17, lineHeight: 1.6, color: 'rgba(255,255,255,0.78)' }}>{t('edekKidsIntro')}</p>
            <div className="edek-actions">
              <a href="https://edek.kids/gry/">
                <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M8 5h8c3 0 4 2 5 7l1 5c.5 3-3 4-5 1l-2-3H9l-2 3c-2 3-5.5 2-5-1l1-5c1-5 2-7 5-7Z M6 10h4M8 8v4M15 11h.1M18 9h.1" />
                </svg>
                {t('edekGames')}
              </a>
              <a href="https://edek.kids/pytania/" hrefLang="pl">
                <svg aria-hidden="true" width="14" height="16" viewBox="0 0 14 16" fill="currentColor">
                  <path d="M2 1L13 8L2 15Z" />
                </svg>
                {t('edekKidsLink')}
              </a>
            </div>
            <a href={locale === 'pl' ? '/edek-world/' : '/en/edek-world/'} hrefLang={locale} style={{ display: 'inline-block', marginTop: 16, color: '#ffcf47', fontWeight: 700 }}>
              {locale === 'pl' ? 'EDEK World. Gry na jednym ekranie i online dla całej rodziny' : 'EDEK World. Free family games on one screen and online'}
            </a>
          </div>
          <div className="edek-previews">
            <Preview clip="tecza" path="pytania/jak-powstaje-tecza" title={t('edekRainbow')} />
            <Preview clip="wulkan" path="pytania/dlaczego-wulkan-wybucha" title={t('edekVolcano')} />
            <Preview clip="jazda" path="gry/turbo-deska" title="Turbo Deska" />
            <Preview clip="farma" path="gry/farma-edka" title={t('edekFarm')} />
          </div>
        </aside>
      </div>
    </section>
  )
}
