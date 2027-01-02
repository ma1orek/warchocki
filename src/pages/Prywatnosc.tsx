import { useEffect, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

// Polityka prywatności warchocki.pl (2.01.2027): /polityka-prywatnosci i /en/privacy-policy.
// Opisuje to, co strona naprawdę robi: formularz (src/pages/Wspolpraca.tsx, src/lib/formMail.ts, src/lib/crmInquiry.ts),
// zgodę na Google Analytics (public/zgoda.js), źródło wizyty (src/lib/visitSource.ts), licznik mera-site.js i osadzone filmy.
// Zmiana w którymś z tych miejsc = zmiana tej strony i daty UPDATED. Dostawcy i okresy jak w merarobotics.com/privacy/.
const UPDATED = { pl: '2 stycznia 2027', en: '2 January 2027' }
const MAIL = 'contact@merarobotics.com'

const link = { color: '#fff', textDecoration: 'underline', textUnderlineOffset: 3 }
const A = ({ href, children }: { href: string; children: ReactNode }) => <a href={href} rel="noopener" style={link}>{children}</a>
const H = ({ id, children }: { id?: string; children: ReactNode }) => <h2 id={id} style={{ fontSize: 22, fontWeight: 700, lineHeight: 1.3, margin: '44px 0 14px', color: '#fff', scrollMarginTop: 90 }}>{children}</h2>
const P = ({ children }: { children: ReactNode }) => <p style={{ margin: '0 0 14px' }}>{children}</p>
const Ul = ({ items }: { items: ReactNode[] }) => <ul style={{ margin: '0 0 14px', paddingLeft: 22, listStyle: 'disc' }}>{items.map((x, i) => <li key={i} style={{ marginBottom: 8 }}>{x}</li>)}</ul>
const Settings = ({ children }: { children: ReactNode }) => (
  <button type="button" data-zgoda style={{ ...link, padding: 0, border: 'none', background: 'none', font: 'inherit', cursor: 'pointer' }}>{children}</button>
)

function Pl() {
  return <>
    <H>1. Kto odpowiada za dane</H>
    <P>Administratorem danych jest MERA ROBOTICS sp. z o.o., ul. Komitetu Obrony Robotników 30 lok. 96, 02-148 Warszawa, KRS 0001266221, NIP 5223384081. W sprawach danych napisz na <A href={`mailto:${MAIL}`}>{MAIL}</A>.</P>

    <H id="formularz">2. Formularz współpracy i wiadomości</H>
    <P>Dostajemy to, co wpiszesz lub wybierzesz: imię, nazwisko, telefon, e-mail, opis, a jeśli podasz, także firmę, stanowisko, termin, miejsce i budżet. Do zapytania dołączamy też informację, skąd trafiłeś na stronę (punkt 4).</P>
    <Ul items={[
      'Pytasz we własnym imieniu: używamy danych, żeby odpowiedzieć i przygotować ofertę (art. 6 ust. 1 lit. b RODO).',
      'Piszesz w imieniu firmy lub instytucji albo jako fan lub dziennikarz: używamy danych, żeby odpowiedzieć, bo mamy w tym prawnie uzasadniony interes (art. 6 ust. 1 lit. f RODO).',
      'Chronimy też formularz przed spamem (art. 6 ust. 1 lit. f RODO).',
    ]} />
    <P>Podanie danych jest dobrowolne, ale bez pól oznaczonych gwiazdką nie wyślesz formularza. Zapytanie trafia do naszej bazy i na skrzynkę e-mail zespołu. Zapytania o wydarzenia, kampanie i media zapisujemy też w systemie CRM, który może przygotować szkic odpowiedzi z pomocą AI. Szkic zawsze sprawdza i wysyła człowiek.</P>

    <H id="statystyki">3. Google Analytics, tylko za zgodą</H>
    <P>Google Analytics uruchamia się dopiero, gdy klikniesz „Zgadzam się”. Mierzy odwiedziny i kliknięcia, a my dzięki temu ulepszamy stronę. Dostawcą jest Google Ireland Limited. Google dostaje wtedy m.in. adres IP, adres odwiedzanej strony oraz dane o przeglądarce i urządzeniu, i zapisuje pliki cookie <code>_ga</code> i <code>_ga_5WJ0SLHCZV</code> (do 2 lat). Podstawą jest Twoja zgoda (art. 6 ust. 1 lit. a RODO).</P>
    <P>Decyzję zapisujemy w pamięci przeglądarki (wpis <code>warchocki_zgoda</code>), żeby nie pytać za każdym razem. Możesz ją zmienić w każdej chwili: <Settings>otwórz ustawienia cookies</Settings>. Po odmowie strona usuwa pliki cookie Google Analytics ze swojej domeny.</P>

    <H>4. Co działa bez zgody</H>
    <Ul items={[
      <><strong>Licznik odwiedzin bez ciasteczek.</strong> Zapisuje adres strony bez parametrów, język, kraj, rodzaj urządzenia, stronę, z której przyszedłeś, oznaczenie kampanii, otwarcie formularza i czas na stronie. Z adresu IP i nazwy przeglądarki serwer tworzy skrót ważny jeden dzień, a samego adresu IP nie zapisuje. Szczegółowe wpisy kasujemy po 90 dniach. Podstawa: prawnie uzasadniony interes, czyli wiedza, które strony są odwiedzane (art. 6 ust. 1 lit. f RODO).</>,
      <><strong>Źródło wizyty.</strong> Strona pamięta, skąd do nas trafiłeś, w tym oznaczenia kampanii i kliknięć reklam z adresu (wpis <code>mera_src</code>). Wpis znika po zamknięciu karty. Trafia do nas dopiero z wysłanym formularzem.</>,
      <><strong>Logi techniczne.</strong> Hosting zapisuje m.in. adres IP oraz czas i adres żądania, żeby strona działała bezpiecznie.</>,
    ]} />

    <H>5. Filmy i czcionki z innych serwisów</H>
    <P>Niektóre strony pokazują filmy z TikToka, YouTube’a, Instagrama lub Facebooka. Gdy film się wczytuje, Twoja przeglądarka łączy się z tym serwisem, a on może zapisać własne pliki cookie i przetwarza dane według własnych zasad. Czcionkę Caveat pobieramy z Google Fonts, więc Google dostaje wtedy Twój adres IP.</P>

    <H>6. Komu przekazujemy dane</H>
    <P>Dane widzi zespół MERA. Na nasze zlecenie przetwarzają je:</P>
    <Ul items={[
      'Supabase: baza danych i CRM, serwery w Szwajcarii,',
      'Netlify: hosting strony i funkcje serwera, przez które przechodzi formularz, także w USA,',
      'Google: skrzynka Gmail zespołu, szkice odpowiedzi w CRM, a po zgodzie Google Analytics,',
      'GoDaddy: poczta w domenie merarobotics.com,',
      'FormSubmit: zapasowa wysyłka formularza, gdy nasz serwer nie odpowie,',
      'Anthropic i OpenAI: szkice odpowiedzi w CRM.',
    ]} />
    <P>Część tych firm działa poza Europejskim Obszarem Gospodarczym. Przekazujemy im dane na podstawie decyzji Komisji Europejskiej o odpowiednim stopniu ochrony albo standardowych klauzul umownych. Nie sprzedajemy danych.</P>

    <H>7. Jak długo je przechowujemy</H>
    <Ul items={[
      'Zapytania bez umowy: do przedawnienia ewentualnych roszczeń, nie dłużej niż 6 lat od ostatniego kontaktu.',
      'Dane z umów i faktur: 5 lat od końca roku podatkowego.',
      'Logi techniczne: do 30 dni.',
    ]} />

    <H id="prawa">8. Twoje prawa</H>
    <P>Możesz zażądać dostępu do danych, ich kopii, poprawienia, usunięcia, ograniczenia przetwarzania lub przeniesienia. Możesz też sprzeciwić się przetwarzaniu opartemu na prawnie uzasadnionym interesie i w każdej chwili cofnąć zgodę na statystyki. Cofnięcie nie wpływa na to, co działo się wcześniej. Napisz na <A href={`mailto:${MAIL}`}>{MAIL}</A>, odpowiemy w ciągu miesiąca. Masz też prawo złożyć skargę do Prezesa Urzędu Ochrony Danych Osobowych (<A href="https://uodo.gov.pl">uodo.gov.pl</A>).</P>
    <P>Nie podejmujemy wobec Ciebie decyzji opartych wyłącznie na automatycznym przetwarzaniu danych.</P>

    <H>9. Inne strony MERA</H>
    <P>merarobotics.com i mera.rent mają <A href="https://merarobotics.com/privacy/">wspólną politykę prywatności</A>. O zmianach tej polityki piszemy tutaj, a datę podajemy na górze.</P>
  </>
}

function En() {
  return <>
    <H>1. Who is responsible for your data</H>
    <P>The data controller is MERA ROBOTICS sp. z o.o., ul. Komitetu Obrony Robotników 30 lok. 96, 02-148 Warsaw, Poland, KRS 0001266221, NIP 5223384081. For anything about your data, write to <A href={`mailto:${MAIL}`}>{MAIL}</A>.</P>

    <H id="formularz">2. Enquiry form and messages</H>
    <P>We receive what you type or choose: first name, last name, phone, email and description and, if you give them, your company, position, date, place and budget. We also attach how you found the site (section 4).</P>
    <Ul items={[
      'You write for yourself: we use the data to reply and prepare an offer (Article 6(1)(b) GDPR).',
      'You write for a company or institution, or as a fan or journalist: we use the data to reply, which is our legitimate interest (Article 6(1)(f) GDPR).',
      'We also protect the form against spam (Article 6(1)(f) GDPR).',
    ]} />
    <P>Giving us the data is voluntary, but the form cannot be sent without the fields marked with an asterisk. Your enquiry goes to our database and to the team’s mailbox. We also save enquiries about events, campaigns and media in our CRM, which may prepare a draft reply with the help of AI. A person always checks and sends it.</P>

    <H id="statystyki">3. Google Analytics, only with your consent</H>
    <P>Google Analytics starts only after you click “Accept”. It measures visits and clicks, which helps us improve the site. The provider is Google Ireland Limited. Google then receives, among other things, your IP address, the address of the page you visit and information about your browser and device, and stores the cookies <code>_ga</code> and <code>_ga_5WJ0SLHCZV</code> (for up to 2 years). The legal basis is your consent (Article 6(1)(a) GDPR).</P>
    <P>We save your decision in your browser (entry <code>warchocki_zgoda</code>) so that we do not ask every time. You can change it at any moment: <Settings>open cookie settings</Settings>. If you decline, the site deletes the Google Analytics cookies from its own domain.</P>

    <H>4. What works without consent</H>
    <Ul items={[
      <><strong>Cookieless visit counter.</strong> It records the page address without parameters, language, country, device type, the page you came from, the campaign tag, the opening of a form and the time on the page. The server turns the IP address and browser name into a digest valid for one day and does not store the IP address itself. Detailed entries are deleted after 90 days. Legal basis: our legitimate interest in knowing which pages are visited (Article 6(1)(f) GDPR).</>,
      <><strong>Source of the visit.</strong> The site remembers how you found us, including campaign and ad click tags from the address (entry <code>mera_src</code>). The entry disappears when you close the tab. We receive it only together with a form you send.</>,
      <><strong>Technical logs.</strong> The hosting provider records, among other things, the IP address and the time and address of each request to keep the site secure.</>,
    ]} />

    <H>5. Videos and fonts from other services</H>
    <P>Some pages show videos from TikTok, YouTube, Instagram or Facebook. When a video loads, your browser connects to that service, which may store its own cookies and processes data under its own rules. We load the Caveat font from Google Fonts, so Google receives your IP address.</P>

    <H>6. Who receives the data</H>
    <P>The MERA team can see the data. These companies process it on our behalf:</P>
    <Ul items={[
      'Supabase: database and CRM, servers in Switzerland,',
      'Netlify: website hosting and the server functions that handle the form, also in the USA,',
      'Google: the team’s Gmail mailbox, draft replies in the CRM and, with your consent, Google Analytics,',
      'GoDaddy: email in the merarobotics.com domain,',
      'FormSubmit: backup delivery of the form when our server does not respond,',
      'Anthropic and OpenAI: draft replies in the CRM.',
    ]} />
    <P>Some of these companies operate outside the European Economic Area. We transfer data to them under a European Commission adequacy decision or standard contractual clauses. We do not sell data.</P>

    <H>7. How long we keep it</H>
    <Ul items={[
      'Enquiries that do not lead to a contract: until any claims expire, no longer than 6 years from the last contact.',
      'Data from contracts and invoices: 5 years from the end of the tax year.',
      'Technical logs: up to 30 days.',
    ]} />

    <H id="prawa">8. Your rights</H>
    <P>You can ask for access to your data, a copy, correction, deletion, restriction of processing or transfer. You can also object to processing based on our legitimate interest and withdraw your consent to statistics at any time. Withdrawal does not affect what happened before it. Write to <A href={`mailto:${MAIL}`}>{MAIL}</A> and we will reply within a month. You also have the right to complain to the President of the Polish Personal Data Protection Office (<A href="https://uodo.gov.pl">uodo.gov.pl</A>).</P>
    <P>We do not make decisions about you based solely on automated processing.</P>

    <H>9. Other MERA websites</H>
    <P>merarobotics.com and mera.rent share <A href="https://merarobotics.com/en/privacy/">one privacy policy</A>. We publish changes to this policy here and show the date at the top.</P>
  </>
}

export default function Prywatnosc() {
  const en = useLocation().pathname.startsWith('/en/')
  useEffect(() => { document.title = en ? 'Privacy policy | Edward Warchocki' : 'Polityka prywatności | Edward Warchocki' }, [en])
  return (
    <div style={{ background: '#000', minHeight: '100vh', color: 'rgba(255,255,255,0.78)' }}>
      <Navbar />
      <main style={{ maxWidth: 760, margin: '0 auto', padding: '120px 20px 80px', fontSize: 16, lineHeight: 1.7, overflowWrap: 'anywhere' }}>
        <h1 style={{ fontSize: 'clamp(30px, 6vw, 46px)', fontWeight: 700, lineHeight: 1.1, letterSpacing: '-0.02em', color: '#fff', marginBottom: 12 }}>{en ? 'Privacy policy' : 'Polityka prywatności'}</h1>
        <p style={{ color: 'rgba(255,255,255,0.62)', marginBottom: 8 }}>{en ? `warchocki.pl, updated ${UPDATED.en}` : `warchocki.pl, aktualizacja: ${UPDATED.pl}`}</p>
        {en ? <En /> : <Pl />}
      </main>
      <Footer />
    </div>
  )
}
