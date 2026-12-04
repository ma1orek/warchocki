import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import video from '../data/boarsVideo.json'
import evidence from '../data/campaignEvidence.json'
import { businessInquiry, useT } from '../lib/i18n'
import './warsaw-video.css'

export default function WarsawVideo() {
  const { locale } = useT()
  const en = locale === 'en'
  const page = video.pages[locale]
  const reuters = evidence.items.find(item => item.id === 'reuters')
  return <div className="warsaw-video">
    <Navbar />
    <main>
      <header>
        <p><time dateTime={video.uploadDate}>{page.date}</time> · {video.seconds} s · Unitree G1</p>
        <h1>{page.title}</h1>
      </header>
      <iframe title={page.title} src={video.embed} allowFullScreen
        allow="encrypted-media; picture-in-picture"
        referrerPolicy="strict-origin-when-cross-origin" />
      <section>
        <p>{page.description}</p>
        <div className="video-links">
          <a href={video.url}>{en ? 'Watch on YouTube' : 'Obejrzyj na YouTube'} ↗</a>
          {reuters && <a href={reuters.source}>{en ? 'Reuters coverage' : 'Relacja agencji Reuters'} ↗</a>}
        </div>
        <h2>{en ? 'Cite the original' : 'Jak podpisać źródło'}</h2>
        <p>{page.credit}</p>
        <div className="video-links"><a href={page.reuseInquiry}>{page.reuseLabel} ↗</a></div>
        <p>{page.reuse}</p>
        <div className="video-links">
          <a href={evidence.press[locale]}>{en ? 'Press contact and photos' : 'Kontakt i zdjęcia dla redakcji'} ↗</a>
          <a href={businessInquiry(locale, 'campaign')}>{en ? 'Plan a campaign with Edward' : 'Zaplanuj kampanię z Edwardem'} ↗</a>
        </div>
      </section>
    </main>
    <Footer />
  </div>
}
