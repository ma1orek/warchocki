import { useRef, useState } from 'react'
import samples from '../data/campaignBriefs.json'
import { useLocation } from 'react-router-dom'
import evidence from '../data/campaignEvidence.json'
import video from '../data/boarsVideo.json'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import './campaign-evidence.css'
import { businessInquiry } from '../lib/i18n'

function CampaignSample({ title, text, en }: { title: string; text: string; en: boolean }) {
  const example = useRef<HTMLParagraphElement>(null)
  const [message, setMessage] = useState('')

  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setMessage(en ? 'Copied. Paste it into your enquiry.' : 'Skopiowano. Wklej tekst w formularzu.')
    } catch {
      if (example.current) window.getSelection()?.selectAllChildren(example.current)
      setMessage(en ? 'Copy the text above manually.' : 'Skopiuj tekst powyżej ręcznie.')
    }
  }

  return <details onToggle={() => setMessage('')}>
    <summary>{title}</summary>
    <p ref={example}>{text}</p>
    {typeof window !== 'undefined' && <div className="evidence-actions">
      <button type="button" onClick={copy}>{en ? 'Copy example' : 'Kopiuj wzór'}</button>
      <span role="status">{message}</span>
    </div>}
  </details>
}

export default function CampaignEvidence() {
  const en = useLocation().pathname.startsWith('/en/')
  const lang = en ? 'en' : 'pl'
  const brief = businessInquiry(lang, 'campaign')
  return <div className="campaign-evidence"><Navbar />
    <main>
      <header>
        <p>Edward Warchocki / MERA Robotics</p>
        <h1>{en ? 'Campaign evidence for your pitch' : 'Źródła do prezentacji dla klienta'}</h1>
        <p>{en ? 'Check where the numbers come from before putting them in a proposal. Each entry identifies the publisher, the period and what was measured.' : 'Sprawdź pochodzenie liczb, zanim wpiszesz je do oferty. Przy każdym przykładzie znajdziesz autora, okres pomiaru i link do materiału źródłowego.'}</p>
        <div className="evidence-actions">
          <a href="#briefs">{en ? 'Choose a campaign brief' : 'Wybierz wzór zapytania'}</a>
          <button type="button" onClick={() => window.print()}>{en ? 'Print or save as PDF' : 'Drukuj lub zapisz jako PDF'}</button>
          <a href="/campaign-evidence.json" download>{en ? 'Download the source list (JSON)' : 'Pobierz listę źródeł (JSON)'}</a>
        </div>
      </header>
      {evidence.items.map(item => <article id={item.id} key={item.id}>
        {item.image && <img src={item.image} alt="" width="360" height="230" loading="lazy" />}
        <div><p className="evidence-meta">{item.publisher} · {item.period[lang]}</p><h2>{item.title[lang]}</h2>
          <p>{item.finding[lang]}</p><p>{item.scope[lang]}</p>
          {en && item.englishReport
            ? <div className="evidence-links"><a href={item.englishReport} hrefLang="en">Read the report in English ↗</a><a href={item.source} hrefLang="pl">Original Polish report ↗</a></div>
            : <a href={item.source}>{en ? 'Open the source' : 'Otwórz źródło'} ↗</a>}
          {item.id === 'reuters' && <p><a href={video.pages[lang].path}>{en ? 'Watch Edward’s original clip' : 'Obejrzyj oryginalny film Edwarda'}</a></p>}
        </div></article>)}
      <section><h2>{en ? 'Plan a campaign with Edward' : 'Zaplanuj kampanię z Edwardem'}</h2>
        <p>{en ? 'Tell us about the product, audience, intended channel and publication window. Indicate where the material will be reused and whether you need paid promotion rights.' : 'Podaj produkt, odbiorców, kanał publikacji i termin. Dodaj, gdzie marka chce później wykorzystać materiał i czy planuje płatną promocję.'}</p>
        <p><a href={evidence.measurementGuide[lang].url}>{evidence.measurementGuide[lang].title} ↗</a></p>
        <div className="campaign-samples" id="briefs">
          <h3>{en ? 'Example briefs' : 'Wzory zapytań'}</h3>
          <p>{en ? 'Choose a format. Copy the example into the enquiry form and replace the text in brackets.' : 'Wybierz format. Wklej wzór w formularzu i uzupełnij pola w nawiasach.'}</p>
          {samples[lang].map(sample => <CampaignSample key={sample.title} en={en} {...sample} />)}
          <p><a href={en ? '/en/campaign-evidence.md' : '/zrodla-dla-marek.md'} download>
            {en ? 'Download briefs and sources (.md)' : 'Pobierz wzory i źródła (.md)'}
          </a></p>
        </div>
        <a href={brief}>{en ? 'Start a campaign brief' : 'Przygotuj brief kampanii'} ↗</a>
      </section>
      <p><a href={evidence.press[lang]}>{en ? 'Press enquiries, image credits and editorial photos' : 'Kontakt dla redakcji, zdjęcia prasowe i zasady podpisu'} ↗</a></p>
    </main><Footer /></div>
}
