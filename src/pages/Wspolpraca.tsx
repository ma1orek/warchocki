import { motion } from 'framer-motion'
import { useRef, useState, type FormEvent, type FocusEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { crmService, sendToCrm } from '../lib/crmInquiry'
import { sendFormMail } from '../lib/formMail'

// Kafelki od 2.01.2027: najpierw okazje firm i instytucji. `type` = kategoria znana mailowi i CRM (lib/crmInquiry.ts, lib/warchocki-mail.mjs),
// `eventType` = typ wydarzenia z listy API MERA (EVENT_TYPES w lib/ax-plan.mjs repo merarobotics).
const TILES = [
  { id: 'Targi i stoisko', emoji: '🏢', desc: 'Robot przy Twoim stoisku', type: 'Eventy', eventType: 'trade_fair' },
  { id: 'Konferencja', emoji: '🎤', desc: 'Kongres, panel, spotkanie', type: 'Eventy', eventType: 'conference' },
  { id: 'Gala', emoji: '🏆', desc: 'Scena i zapowiedzi', type: 'Eventy', eventType: 'gala' },
  { id: 'Event firmowy', emoji: '🤝', desc: 'Jubileusz, integracja, start roku', type: 'Eventy', eventType: 'corporate' },
  { id: 'Otwarcie lub premiera', emoji: '✂️', desc: 'Sklep, galeria, nowy produkt', type: 'Eventy', eventType: 'opening' },
  { id: 'Dni miasta lub festyn', emoji: '🎪', desc: 'Samorząd, ośrodek kultury', type: 'Eventy', eventType: 'city_event' },
  { id: 'Kampania reklamowa', emoji: '📱', desc: 'TikTok, Instagram, YouTube', type: 'Reklama', eventType: '' },
  { id: 'Media', emoji: '📰', desc: 'Prasa, TV, podcast, wywiad', type: 'Media', eventType: '' },
  { id: 'Inna okazja', emoji: '✨', desc: 'Szkoła, sport, urodziny', type: 'Eventy', eventType: 'other' },
]
const FAN = 'Fan'
const ANY_EVENT = 'Eventy' // wejście z ?typ=eventy: wiadomo, że wydarzenie, rodzaj wybiera klient

const inputStyle = {
  width: '100%',
  padding: '14px 16px',
  background: 'rgba(255,255,255,0.03)',
  border: '1px solid rgba(255,255,255,0.1)',
  color: '#fff',
  fontSize: 16,
  fontFamily: "'Space Grotesk', sans-serif",
  outline: 'none',
  transition: 'border-color 0.2s ease',
  boxSizing: 'border-box' as const,
}
const focusOn = (e: FocusEvent<HTMLElement>) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.35)' }
const focusOff = (e: FocusEvent<HTMLElement>) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)' }

const linkButton = { padding: 0, border: 'none', background: 'none', color: '#fff', font: 'inherit', textDecoration: 'underline', textUnderlineOffset: 4, cursor: 'pointer', textAlign: 'left' as const }
const label = { fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.62)', marginBottom: 7, display: 'block' }
const sectionTitle = { fontSize: 12, fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase' as const, color: 'rgba(255,255,255,0.62)', marginBottom: 18 }

export default function Wspolpraca() {
  const [params] = useSearchParams()
  const formRef = useRef<HTMLFormElement>(null)
  const tilesRef = useRef<HTMLDivElement>(null)
  const [pick, setPick] = useState<string>(() => {
    const subject = params.get('typ')
    if (subject === 'reklama') return 'Kampania reklamowa'
    if (subject === 'eventy') return ANY_EVENT
    return subject === 'fan' ? FAN : ''
  })
  const tile = TILES.find((t) => t.id === pick)
  const type = tile?.type ?? pick
  const isFan = pick === FAN
  const isEvent = crmService(type)?.service === 'events'
  const choose = (id: string) => { setPick(id); setKindMissing(false) }
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')
  const [kindMissing, setKindMissing] = useState(false)

  // Formularz zostaje na stronie: bez captchy i bez przekierowań. Mail i rejestr leadów: lib/formMail.ts
  // (nasz szablon, zapasowo FormSubmit), zapytania handlowe dodatkowo do CRM: lib/crmInquiry.ts.
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const d = new FormData(form)
    // honeypot: bot wypełni ukryte pole -> udajemy sukces i nie wysyłamy
    if ((d.get('website') as string)?.trim()) { setSent(true); form.reset(); return }
    if (!tile && !isFan) {
      setKindMissing(true)
      tilesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }
    setSending(true)
    setError('')
    const g = (k: string) => ((d.get(k) as string) || '').trim()
    const city = g('Miasto wydarzenia')
    const country = g('Kraj wydarzenia')
    const place = [city, country].filter(Boolean).join(', ')
    const who = g('Nazwa firmy / organizacji') || `${g('Imię')} ${g('Nazwisko')}`.trim() || 'warchocki.pl'
    // CRM MERA (19.11.2026): zapytania handlowe dostają rekord i zadanie w CRM ze źródłem „warchocki.pl” (lib/crmInquiry.ts).
    // Idzie równolegle z mailem; klient widzi sukces, gdy zadziała którakolwiek z dwóch dróg. Kategoria „Fan” zostaje przy mailu.
    const message = [isEvent && `Rodzaj wydarzenia: ${pick}`, g('Opis potrzeby')].filter(Boolean).join('\n')
    const budget = g('Budżet')
    const crm = sendToCrm({
      type, eventType: tile?.eventType, budget, city, country, company: g('Nazwa firmy / organizacji'), firstName: g('Imię'), lastName: g('Nazwisko'), position: g('Stanowisko'),
      phone: g('Telefon'), email: g('email'), term: g('Termin / Data'), message,
    })
    const mailed = await sendFormMail({
      type, budget, place, who, company: g('Nazwa firmy / organizacji'), firstName: g('Imię'), lastName: g('Nazwisko'), position: g('Stanowisko'),
      phone: g('Telefon'), email: g('email'), term: g('Termin / Data'), message,
    })
    const saved = await crm
    if (mailed || saved) {
      setSent(true)
      form.reset()
      setPick('')
    } else {
      setError('Coś nie zadziałało. Napisz bezpośrednio na edwardwarchocki@gmail.com')
    }
    setSending(false)
  }

  return (
    <div style={{ position: 'relative', minHeight: '100vh', background: '#000', color: '#fff' }}>
      <Navbar />
      <section style={{ maxWidth: 760, margin: '0 auto', padding: '140px 24px 80px' }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' as const }}
          style={{ textAlign: 'center', marginBottom: 48 }}
        >
          <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.62)', marginBottom: 14 }}>
            Współpraca
          </p>
          <h1 style={{ fontSize: 'clamp(32px, 6vw, 56px)', fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1.05, marginBottom: 18 }}>
            WSPÓŁPRACA<br />Z EDWARDEM
          </h1>
          <p style={{ fontSize: 16, lineHeight: 1.7, color: 'rgba(255,255,255,0.62)' }}>
            Napisz do nas, a wrócimy w ciągu 24 godzin.
          </p>
        </motion.div>

        {sent ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{ textAlign: 'center', padding: '48px 24px', border: '1px solid rgba(255,255,255,0.14)', background: 'rgba(255,255,255,0.03)' }}
          >
            <div style={{ fontSize: 40, marginBottom: 14 }}>🤖</div>
            <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 12 }}>Wysłane!</h2>
            <p style={{ fontSize: 15, lineHeight: 1.7, color: 'rgba(255,255,255,0.6)' }}>
              Dostaliśmy Twoje zapytanie i już na nie patrzymy. Odezwiemy się najszybciej jak się da, zwykle w ciągu 24 godzin. No i elegancko!
            </p>
          </motion.div>
        ) : (
          <form ref={formRef} onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 44 }}>
            {/* honeypot anty-spam (niewidoczny dla ludzi) */}
            <input type="text" name="website" tabIndex={-1} autoComplete="off" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }} aria-hidden="true" />

            {/* 1. Czego dotyczy zapytanie */}
            {isFan ? (
              <p style={{ fontSize: 15, lineHeight: 1.7, color: 'rgba(255,255,255,0.72)' }}>
                Piszesz jako fan Edka.{' '}
                <button type="button" onClick={() => choose('')} style={linkButton}>Chcę zaprosić Edwarda albo zrobić z nim kampanię</button>
              </p>
            ) : (
              <div ref={tilesRef}>
                <p id="inquiry-kind" style={sectionTitle}>1 · Czego dotyczy zapytanie?</p>
                <div role="group" aria-labelledby="inquiry-kind" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(max(150px, 30%), 1fr))', gap: 10 }}>
                  {TILES.map((t) => {
                    const active = pick === t.id
                    return (
                      <button
                        type="button"
                        key={t.id}
                        aria-pressed={active}
                        onClick={() => choose(t.id)}
                        style={{
                          display: 'flex', flexDirection: 'column', gap: 6, textAlign: 'left',
                          padding: '14px 16px', cursor: 'pointer',
                          background: active ? '#fff' : 'rgba(255,255,255,0.03)',
                          color: active ? '#000' : '#fff',
                          border: `1px solid ${active ? '#fff' : 'rgba(255,255,255,0.12)'}`,
                          fontFamily: "'Space Grotesk', sans-serif", transition: 'all 0.15s ease',
                        }}
                      >
                        <span aria-hidden="true" style={{ fontSize: 22 }}>{t.emoji}</span>
                        <span style={{ fontSize: 14, fontWeight: 700 }}>{t.id}</span>
                        <span style={{ fontSize: 12, lineHeight: 1.35, color: active ? 'rgba(0,0,0,0.68)' : 'rgba(255,255,255,0.62)' }}>{t.desc}</span>
                      </button>
                    )
                  })}
                </div>
                {kindMissing && <p role="alert" style={{ fontSize: 14, color: '#ff8a8a', marginTop: 14 }}>Wybierz jedną z opcji, żebyśmy wiedzieli, kto ma odpisać.</p>}
                <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.62)', marginTop: 16 }}>
                  Jesteś fanem? <button type="button" onClick={() => choose(FAN)} style={linkButton}>Napisz do Edka</button>
                </p>
              </div>
            )}

            {/* 2. Dane */}
            <div>
              <p style={sectionTitle}>{isFan ? '' : '2 · '}Dane kontaktowe</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {!isFan && <div>
                  <label htmlFor="inquiry-organization" style={label}>Nazwa firmy / organizacji</label>
                  <input id="inquiry-organization" autoComplete="organization" name="Nazwa firmy / organizacji" style={inputStyle} placeholder="np. Magiczna Księgarnia Sp. z o.o." onFocus={focusOn} onBlur={focusOff} />
                </div>}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  <div>
                    <label htmlFor="inquiry-first-name" style={label}>Imię *</label>
                    <input id="inquiry-first-name" autoComplete="given-name" name="Imię" required style={inputStyle} placeholder="Imię" onFocus={focusOn} onBlur={focusOff} />
                  </div>
                  <div>
                    <label htmlFor="inquiry-last-name" style={label}>Nazwisko *</label>
                    <input id="inquiry-last-name" autoComplete="family-name" name="Nazwisko" required style={inputStyle} placeholder="Nazwisko" onFocus={focusOn} onBlur={focusOff} />
                  </div>
                </div>
                {!isFan && <div>
                  <label htmlFor="inquiry-job" style={label}>Stanowisko</label>
                  <input id="inquiry-job" autoComplete="organization-title" name="Stanowisko" style={inputStyle} placeholder="np. Marketing Manager" onFocus={focusOn} onBlur={focusOff} />
                </div>}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(200px, 100%), 1fr))', gap: 16 }}>
                  {!isFan && <div>
                    <label htmlFor="inquiry-phone" style={label}>Telefon *</label>
                    <input id="inquiry-phone" autoComplete="tel" name="Telefon" type="tel" required style={inputStyle} placeholder="+48 600 000 000" onFocus={focusOn} onBlur={focusOff} />
                  </div>}
                  <div>
                    <label htmlFor="inquiry-email" style={label}>E-mail *</label>
                    <input id="inquiry-email" autoComplete="email" name="email" type="email" required style={inputStyle} placeholder="kontakt@firma.pl" onFocus={focusOn} onBlur={focusOff} />
                  </div>
                </div>
              </div>
            </div>

            {/* 3. Szczegóły */}
            <div>
              <p style={sectionTitle}>{isFan ? 'Wiadomość' : '3 · Szczegóły'}</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {!isFan && (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(200px, 100%), 1fr))', gap: 16 }}>
                    <div>
                      <label htmlFor="inquiry-date" style={label}>{isEvent ? 'Data wydarzenia *' : 'Termin'}</label>
                      <input id="inquiry-date" name="Termin / Data" autoComplete="off" required={isEvent} style={inputStyle} placeholder="np. 15.06.2027 albo czerwiec 2027" onFocus={focusOn} onBlur={focusOff} />
                    </div>
                    {isEvent && <div>
                      <label htmlFor="venue-city" style={label}>Miasto *</label>
                      <input id="venue-city" name="Miasto wydarzenia" maxLength={160} required style={inputStyle} placeholder="np. Poznań" onFocus={focusOn} onBlur={focusOff} />
                    </div>}
                    {isEvent && <div>
                      <label htmlFor="venue-country" style={label}>Kraj (jeśli poza Polską)</label>
                      <input id="venue-country" name="Kraj wydarzenia" maxLength={80} style={inputStyle} placeholder="np. Niemcy" onFocus={focusOn} onBlur={focusOff} />
                    </div>}
                    <div>
                      <label htmlFor="inquiry-budget" style={label}>Budżet (nieobowiązkowo)</label>
                      <input id="inquiry-budget" name="Budżet" autoComplete="off" maxLength={80} style={inputStyle} placeholder="kwota netto albo „proszę o wycenę”" onFocus={focusOn} onBlur={focusOff} />
                    </div>
                  </div>
                )}
                <div>
                  <label htmlFor="inquiry-description" style={label}>{isFan ? 'Twoja wiadomość *' : 'Opisz, czego potrzebujesz *'}</label>
                  <textarea id="inquiry-description" autoComplete="off" name="Opis potrzeby" required rows={5} style={{ ...inputStyle, resize: 'vertical' as const, minHeight: 130 }} placeholder={isFan ? 'Co chcesz powiedzieć Edkowi?' : isEvent ? 'Ilu będzie gości, na ile godzin i co ma robić Edward?' : 'Opisz projekt i co chcesz osiągnąć'} onFocus={focusOn} onBlur={focusOff} />
                </div>
              </div>
            </div>

            {error && <p role="alert" style={{ fontSize: 14, color: '#ff8a8a' }}>{error}</p>}

            <div>
              <button
                type="submit"
                disabled={sending}
                style={{
                  width: '100%', padding: '18px', background: sending ? 'rgba(255,255,255,0.5)' : '#fff', color: '#000',
                  fontSize: 15, fontWeight: 700, letterSpacing: '0.04em', textTransform: 'uppercase',
                  border: 'none', cursor: sending ? 'wait' : 'pointer', fontFamily: "'Space Grotesk', sans-serif",
                }}
              >
                {sending ? 'Wysyłanie...' : (isFan ? 'Wyślij wiadomość' : 'Wyślij zapytanie')}
              </button>
              <p style={{ fontSize: 12, lineHeight: 1.5, color: 'rgba(255,255,255,0.62)', textAlign: 'center', marginTop: 14 }}>
                {isFan ? 'Wysyłając wiadomość, prosisz nas o odpowiedź.' : 'Wysyłając zapytanie, prosisz nas o kontakt w tej sprawie.'} Administratorem danych jest MERA ROBOTICS sp. z o.o. Użyjemy ich, żeby {isFan ? 'Ci odpisać' : 'odpowiedzieć i przygotować ofertę'}. Szczegóły i Twoje prawa: <a href="/polityka-prywatnosci#formularz" target="_blank" rel="noopener" style={{ color: '#fff', textDecoration: 'underline', textUnderlineOffset: 3 }}>polityka prywatności</a>.
              </p>
            </div>
          </form>
        )}
      </section>
      <Footer />
    </div>
  )
}
