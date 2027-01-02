import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom'
import { useEffect } from 'react'
import Home from './pages/Home'
import WynajemEdwarda from './pages/WynajemEdwarda'
import WynajemRobotow from './pages/WynajemRobotow'
import PromocjaSocialMedia from './pages/PromocjaSocialMedia'
import CampaignEvidence from './pages/CampaignEvidence'
import WarsawVideo from './pages/WarsawVideo'
import video from './data/boarsVideo.json'
import ProduktyPage from './pages/ProduktyPage'
import ProduktPage from './pages/ProduktPage'
import RaportDino from './pages/RaportDino'
import RaportPolandRock from './pages/RaportPolandRock'
import Wspolpraca from './pages/Wspolpraca'
import Prywatnosc from './pages/Prywatnosc'

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash)
      if (el) {
        el.scrollIntoView()
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

// Trasy bez routera: BrowserRouter w przeglądarce, StaticRouter przy prerenderze (src/entry-server.tsx).
export function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/wynajem-edwarda" element={<WynajemEdwarda />} />
        <Route path="/wynajem-robotow" element={<WynajemRobotow />} />
        <Route path="/promocja-social-media" element={<PromocjaSocialMedia />} />
        <Route path={video.pages.pl.path} element={<WarsawVideo />} />
        <Route path={video.pages.en.path} element={<WarsawVideo />} />
        <Route path="/zrodla-dla-marek" element={<CampaignEvidence />} />
        <Route path="/en/campaign-evidence" element={<CampaignEvidence />} />
        <Route path="/polityka-prywatnosci" element={<Prywatnosc />} />
        <Route path="/en/privacy-policy" element={<Prywatnosc />} />
        <Route path="/produkty" element={<ProduktyPage />} />
        <Route path="/produkty/:slug" element={<ProduktPage />} />
        <Route path="/raport-dino" element={<RaportDino />} />
        <Route path="/dino" element={<RaportDino />} />
        <Route path="/raport-polandrock" element={<RaportPolandRock />} />
        <Route path="/polandrock" element={<RaportPolandRock />} />
        <Route path="/festiwal" element={<RaportPolandRock />} />
        <Route path="/wspolpraca" element={<Wspolpraca />} />
        <Route path="/kontakt" element={<Wspolpraca />} />
        <Route path="/wydarzenia" element={<Navigate to="/" replace />} />
        <Route path="/en/wydarzenia" element={<Navigate to="/en" replace />} />
        <Route path="/en" element={<Home />} />
        <Route path="/en/wspolpraca" element={<Wspolpraca />} />
        <Route path="/en/wynajem-edwarda" element={<WynajemEdwarda />} />
        <Route path="/en/wynajem-robotow" element={<WynajemRobotow />} />
        <Route path="/en/promocja-social-media" element={<PromocjaSocialMedia />} />
        <Route path="/en/produkty" element={<ProduktyPage />} />
        <Route path="/en/produkty/:slug" element={<ProduktPage />} />
      </Routes>
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}

export default App
