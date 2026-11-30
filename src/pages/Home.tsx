import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Timeline from '../components/Timeline'
import EdekDlaKazdego from '../components/EdekDlaKazdego'
import Produkty from '../components/Produkty'
import Opinie from '../components/Opinie'
import VideoCarousel from '../components/VideoCarousel'
import TikTokGallery from '../components/TikTokGallery'
import Articles from '../components/Articles'
import CrowdsSection from '../components/CrowdsSection'
import Services from '../components/Services'
import Footer from '../components/Footer'
import RentEdward from '../components/RentEdward'

export default function Home() {
  return (
    <div style={{ position: 'relative', minHeight: '100vh', background: '#000' }}>
      <Navbar />
      <Hero />
      <RentEdward />
      {/* 30.11.2026: tu prerender wstawia blok faktów (Bing czyta ok. 125 KB HTML, a koniec strony jest za ok. 400 KB) */}
      <div id="o-edwardzie-ssr" hidden />
      <Timeline />
      <EdekDlaKazdego />
      <Produkty />
      <Opinie limit={15} />
      <VideoCarousel />
      <TikTokGallery />
      <Articles />
      <Services />
      <CrowdsSection />
      <Footer />
    </div>
  )
}
