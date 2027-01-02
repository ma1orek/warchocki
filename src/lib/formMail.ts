// Mail o zgłoszeniu z formularza /wspolpraca (27.12.2026). Najpierw nasz serwer: https://merarobotics.com/api/save-lead zapisuje lead
// w rejestrze i wysyła na Gmail Edwarda mail w szablonie MERA (lib/warchocki-mail.mjs w repo merarobotics). Gdy serwer nie potwierdzi
// maila (`mailed: true`), ten sam mail idzie starą drogą przez FormSubmit (goła tabela), żeby żadne zgłoszenie nie zginęło.
export type MailFields = { type: string; who: string; place: string; company: string; firstName: string; lastName: string; position: string; phone: string; email: string; term: string; message: string; budget?: string }

async function brandMail(f: MailFields): Promise<boolean> {
  try {
    const res = await fetch('https://merarobotics.com/api/save-lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(12000),
      body: JSON.stringify({
        source: 'warchocki.pl', notify: true, category: f.type, company: f.company, first_name: f.firstName, last_name: f.lastName,
        position: f.position, phone: f.phone, email: f.email, term: f.term, place: f.place, budget: f.budget || '', message: f.message,
      }),
    })
    const j = await res.json().catch(() => null)
    return res.ok && j?.mailed === true
  } catch {
    return false
  }
}

async function backupMail(f: MailFields): Promise<boolean> {
  const stamp = new Date().toLocaleString('pl-PL', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' })
  try {
    const res = await fetch('https://formsubmit.co/ajax/edwardwarchocki@gmail.com', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        // godzina w temacie: Gmail nie łączy wtedy osobnych zgłoszeń w jeden wątek
        _subject: `[${(f.type || 'Ogólne').toUpperCase()}] Zapytanie o współpracę: ${f.who} • ${stamp}`,
        _template: 'table',
        _captcha: 'false',
        'Rodzaj współpracy': f.type || '-',
        'Nazwa firmy / organizacji': f.company || '-',
        'Imię': f.firstName,
        'Nazwisko': f.lastName,
        'Stanowisko': f.position || '-',
        'Telefon': f.phone || '-',
        email: f.email,
        'Termin / Data': f.term || '-',
        ...(f.place ? { 'Miejsce wydarzenia': f.place } : {}),
        ...(f.budget ? { 'Budżet': f.budget } : {}),
        'Opis potrzeby': f.message,
      }),
    })
    return res.ok
  } catch {
    return false
  }
}

/** true = mail o zgłoszeniu wyszedł jedną z dwóch dróg. */
export async function sendFormMail(f: MailFields): Promise<boolean> {
  return (await brandMail(f)) || backupMail(f)
}
