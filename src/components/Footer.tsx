import { meraDestinations } from '../lib/mera-destinations.mjs'
import video from '../data/boarsVideo.json'
import SocialLinks from './SocialLinks'
import { Link } from 'react-router-dom'
import useIsMobile from '../hooks/useIsMobile'
import { useT, localizedPath } from '../lib/i18n'

export default function Footer() {
  const m = useIsMobile()
  const { locale } = useT()
  const company = meraDestinations(locale)

  return (
    <footer style={{ position: 'relative', padding: m ? '40px 0' : '64px 0', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
      <div style={{ maxWidth: 1400, margin: '0 auto', padding: '0 clamp(20px,5vw,48px)' }}>
        <div style={{ display: 'flex', flexDirection: m ? 'column' : 'row', flexWrap: 'wrap', alignItems: m ? 'flex-start' : 'center', justifyContent: 'space-between', gap: 20, marginBottom: 24 }}>
          <Link to={localizedPath('/', locale)} style={{ display: 'flex', alignItems: 'center' }}>
            <img src="/Layer_1 (1) 1.png" alt="Edward Warchocki" style={{ height: m ? 24 : 32, width: 'auto' }} />
          </Link>
          <SocialLinks />
        </div>

        <div style={{ display: 'flex', flexDirection: m ? 'column' : 'row', alignItems: m ? 'flex-start' : 'center', justifyContent: 'space-between', gap: 12, paddingTop: 20, borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <div>
            <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.62)' }}>&copy; 2026 WARCHOCKI.PL</p>
            <p style={{ marginTop: 6, fontSize: 13 }}><a href={video.pages[locale].path}>
              {locale === 'en' ? 'Warsaw wild boar video' : 'Film z dzikami w Warszawie'}
            </a></p>
            <p style={{ marginTop: 6, fontSize: 13 }}><a href={locale === 'en' ? '/en/campaign-evidence' : '/zrodla-dla-marek'}>
              {locale === 'en' ? 'Campaign results and sources' : 'Wyniki kampanii i źródła'}
            </a></p>
            <p style={{ marginTop: 6, fontSize: 13 }}><a href={locale === 'en' ? '/en/privacy-policy' : '/polityka-prywatnosci'}>
              {locale === 'en' ? 'Privacy policy' : 'Polityka prywatności'}
            </a>{' · '}<button type="button" data-zgoda style={{ padding: 0, border: 'none', background: 'none', color: 'inherit', font: 'inherit', cursor: 'pointer' }}>
              {locale === 'en' ? 'Cookie settings' : 'Ustawienia cookies'}
            </button></p>
            <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.62)', marginTop: 6 }}>
              {locale === 'en' ? 'Edward is developed and run by ' : 'Edwarda rozwija i obsługuje '}
              <a href={company.home} target="_blank" rel="noopener" style={{ color: '#fff', textDecoration: 'underline' }}>MERA Robotics</a>.
            </p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: m ? 14 : 22, flexWrap: 'wrap' }}>
            <a href={company.home} target="_blank" rel="noopener noreferrer" aria-label="MERA Robotics" style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#fff', textDecoration: 'none', fontSize: 13, fontWeight: 600, letterSpacing: '.12em' }}>
              <img src="/mera-mark.svg" alt="" width={22} height={24} style={{ height: 24, width: 'auto' }} />
              MERA ROBOTICS
            </a>
            {[
              ['merarobotics.com', company.home],
              ['MERA OS', company.app],
              ['MERA RENT', locale === 'pl' ? 'https://mera.rent/pl/' : 'https://mera.rent/en/'],
              ['MERA SHOP', locale === 'pl' ? 'https://merarobotics.com/pl/sklep' : 'https://merarobotics.com/en/shop'],
            ].map(([label, href]) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" style={{ fontSize: 12, color: 'rgba(255,255,255,0.62)', transition: 'color 0.2s', textDecoration: 'none' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.85)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.45)')}>
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
