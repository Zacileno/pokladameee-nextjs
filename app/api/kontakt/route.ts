import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'
import { isValidLetters, isValidPlace, isValidPhoneChars, isValidDigitsSpace, leadFieldError } from '@/lib/formInput'

const resend = new Resend(process.env.RESEND_API_KEY)

const escapeHtml = (value: unknown): string =>
  String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] as string))

// --- In-memory rate limiting ---
// Funguje per serverless instance (Vercel) — nesdílí se napříč regiony/instancemi,
// ale odchytí skriptované zneužití v rámci jednoho warm instance. Pro tenhle rozsah
// (poptávkový formulář) je to dostatečná ochrana bez externí závislosti.
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000 // 15 minut
const RATE_LIMIT_MAX = 5 // max. 5 odeslání na IP za okno

const requestLog = new Map<string, number[]>()

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const timestamps = (requestLog.get(ip) || []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS)
  timestamps.push(now)
  requestLog.set(ip, timestamps)

  // Občasný úklid starých záznamů, ať mapa neroste do nekonečna
  if (Math.random() < 0.01) {
    for (const [key, times] of requestLog) {
      if (times.every((t) => now - t >= RATE_LIMIT_WINDOW_MS)) requestLog.delete(key)
    }
  }

  return timestamps.length > RATE_LIMIT_MAX
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  if (isRateLimited(ip)) {
    return NextResponse.json({ error: 'Příliš mnoho požadavků. Zkuste to prosím za chvíli znovu.' }, { status: 429 })
  }

  const body = await req.json()
  const { jmeno, prijmeni, email, telefon, ulice, mesto, psc, zprava, typ, pozice, souhlas, kontrolni_pole } = body
  // ID poptávky z formuláře (páruje ERP s GA4). Cokoli v jiném formátu zahodíme.
  const leadId = typeof body.lead_id === 'string' && /^PK-[A-Z0-9]{4,12}-[A-Z0-9]{4}$/.test(body.lead_id) ? body.lead_id : undefined
  // UTM a gclid/fbclid z cookies (lib/utm.ts). Bereme jen známá pole, text max. 255 znaků.
  const utm: Record<string, string> = {}
  for (const k of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'gclid', 'fbclid']) {
    const v = body.utm?.[k]
    if (typeof v === 'string' && v.trim()) utm[k] = v.trim().slice(0, 255)
  }

  // Honeypot — skryté pole vyplňují jen boti (lidem zůstává prázdné a neviditelné).
  // Vracíme "úspěch", ať boti nezkouší API volat opakovaně jinak.
  if (kontrolni_pole) {
    return NextResponse.json({ success: true })
  }

  const celeJmeno = prijmeni ? `${jmeno} ${prijmeni}` : jmeno
  const isPrihlaska = typ === 'kariera'

  if (!jmeno || !email || !telefon) {
    return NextResponse.json({ error: 'Chybí povinná pole' }, { status: 400 })
  }

  if (!souhlas) {
    return NextResponse.json({ error: 'Je nutné souhlasit se zpracováním osobních údajů' }, { status: 400 })
  }

  if (
    !isValidLetters(String(jmeno)) ||
    (prijmeni && !isValidLetters(String(prijmeni))) ||
    (mesto && !isValidPlace(String(mesto))) ||
    !isValidPhoneChars(String(telefon)) ||
    (psc && !isValidDigitsSpace(String(psc)))
  ) {
    return NextResponse.json({ error: 'Neplatný formát některého pole' }, { status: 400 })
  }

  // Poptávka jde do ERP, které e-mail, telefon a PSČ kontroluje přísněji
  // (lib/formInput.ts) — stejná kontrola tady, ať chyba nepřijde až z ERP.
  if (!isPrihlaska) {
    const fieldError = leadFieldError({ email: String(email), telefon: String(telefon), psc: psc ? String(psc) : undefined })
    if (fieldError) return NextResponse.json({ error: fieldError }, { status: 400 })
  }

  // Escapované verze pro vkládání do HTML e-mailů — surová data jdou jen do Make webhooku a `to:` pole Resendu
  const eJmeno = escapeHtml(jmeno)
  const eCeleJmeno = escapeHtml(celeJmeno)
  const eEmail = escapeHtml(email)
  const eTelefon = escapeHtml(telefon)
  const eMesto = escapeHtml(mesto)
  const eZprava = escapeHtml(zprava)
  const ePozice = escapeHtml(pozice)

  // --- Poptávka rovnou do ERP (obchodní případ OP01) ---
  // ERP každé doručení zaloguje (Nastavení → Webhook log). Kariérní přihlášky
  // do ERP nepatří. Neplatná data (422) vracíme formuláři, ať je zákazník
  // opraví — jinak by poptávka v ERP chyběla a nikdo by to nevěděl.
  let erpOk = false
  const erpUrl = process.env.ERP_WEB_LEAD_URL
  const erpSecret = process.env.ERP_WEB_LEAD_SECRET
  if (!isPrihlaska && erpUrl && erpSecret) {
    try {
      const erpRes = await fetch(erpUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Webhook-Secret': erpSecret },
        body: JSON.stringify({
          jmeno: celeJmeno,
          email,
          telefon,
          ulice,
          mesto,
          psc,
          zprava,
          souhlas: true,
          zdroj_url: req.headers.get('referer') || undefined,
          // Do ERP jen po zapnutí (ERP_SEND_LEAD_ID=1), až ERP pole lead_id přijímá —
          // neznámé pole by mohlo skončit chybou 422 a poptávka by neprošla.
          ...(process.env.ERP_SEND_LEAD_ID === '1' && leadId ? { lead_id: leadId } : {}),
          // UTM stejně: až ERP pole přijímá (ERP_SEND_UTM=1).
          ...(process.env.ERP_SEND_UTM === '1' ? utm : {}),
        }),
        signal: AbortSignal.timeout(10_000),
      })
      if (erpRes.status === 422) {
        const data = (await erpRes.json().catch(() => null)) as { fieldErrors?: Record<string, string[]> } | null
        const first = Object.values(data?.fieldErrors ?? {})[0]?.[0]
        return NextResponse.json({ error: first || 'Neplatný formát některého pole' }, { status: 400 })
      }
      erpOk = erpRes.ok
      if (!erpRes.ok) {
        console.error('ERP vrátilo chybu:', erpRes.status, await erpRes.text().catch(() => ''))
      }
    } catch (err) {
      console.error('Odeslání do ERP selhalo:', err)
    }
  }

  // Webhook i e-maily níže jsou navzájem nezávislé (obalené vlastním try/catch) —
  // selhání jednoho (např. výpadek Make.com) nesmí strhnout celý požadavek a připravit
  // Adama o notifikační e-mail, který dorazí i tak.
  let webhookOk = false
  const webhookUrl = isPrihlaska
    ? (process.env.MAKE_WEBHOOK_URL_KARIERA || process.env.MAKE_WEBHOOK_URL)
    : process.env.MAKE_WEBHOOK_URL
  if (webhookUrl) {
    try {
      const webhookRes = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jmeno: celeJmeno, email, telefon, ulice, mesto, psc, zprava, typ, pozice, souhlas: true, souhlasDatum: new Date().toISOString(), lead_id: leadId, ...utm }),
      })
      webhookOk = webhookRes.ok
      if (!webhookRes.ok) {
        console.error('Make webhook vrátil chybu:', webhookRes.status, await webhookRes.text().catch(() => ''))
      }
    } catch (err) {
      console.error('Make webhook selhal:', err)
    }
  }

  let adamEmailOk = false

  if (isPrihlaska) {
    // --- Email Adamovi: nová přihláška ---
    try {
    await resend.emails.send({
      from: 'no-reply@pokladameee.cz',
      to: ['adam.hajdusek@pokladameee.cz', 'lucie.durcakova@pokladameee.cz'],
      subject: `Nová přihláška — ${celeJmeno}${pozice ? ` (${pozice})` : ''}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 32px;">
          <div style="background: #154C86; padding: 24px 32px; border-radius: 8px 8px 0 0;">
            <h1 style="color: white; margin: 0; font-size: 22px;">Nová přihláška z kariéra stránky</h1>
            ${ePozice ? `<p style="color: rgba(255,255,255,0.7); margin: 8px 0 0; font-size: 14px;">Pozice: ${ePozice}</p>` : ''}
          </div>
          <div style="background: #f8f7f5; padding: 32px; border-radius: 0 0 8px 8px; border: 1px solid #efefed; border-top: none;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr><td style="padding: 8px 0; color: #9a9a96; font-size: 13px; width: 140px;">Jméno</td><td style="padding: 8px 0; font-weight: 700;">${eCeleJmeno}</td></tr>
              <tr><td style="padding: 8px 0; color: #9a9a96; font-size: 13px;">Email</td><td style="padding: 8px 0;"><a href="mailto:${eEmail}" style="color: #154C86;">${eEmail}</a></td></tr>
              <tr><td style="padding: 8px 0; color: #9a9a96; font-size: 13px;">Telefon</td><td style="padding: 8px 0;"><a href="tel:${eTelefon}" style="color: #154C86; font-weight: 700;">${eTelefon}</a></td></tr>
              ${eMesto ? `<tr><td style="padding: 8px 0; color: #9a9a96; font-size: 13px;">Město</td><td style="padding: 8px 0;">${eMesto}</td></tr>` : ''}
              ${eZprava ? `<tr><td style="padding: 8px 0; color: #9a9a96; font-size: 13px; vertical-align: top;">Zkušenosti / motivace</td><td style="padding: 8px 0;">${eZprava}</td></tr>` : ''}
            </table>
            <div style="margin-top: 24px; padding-top: 24px; border-top: 1px solid #efefed;">
              <a href="mailto:${eEmail}" style="background: #FF8800; color: white; padding: 12px 24px; border-radius: 6px; text-decoration: none; font-weight: 700; font-size: 15px;">Odpovědět uchazeči</a>
            </div>
          </div>
        </div>
      `,
    })
    adamEmailOk = true
    } catch (err) {
      console.error('Email Adamovi (přihláška) selhal:', err)
    }

    // --- Potvrzovací email uchazeči ---
    try {
    await resend.emails.send({
      from: 'no-reply@pokladameee.cz',
      to: email,
      subject: 'Přijali jsme vaši přihlášku — pokládámeee.cz',
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 32px;">
          <div style="background: #154C86; padding: 24px 32px; border-radius: 8px 8px 0 0;">
            <h1 style="color: white; margin: 0; font-size: 22px;">pokládám<span style="color: #FF8800;">eee</span>.cz</h1>
            <p style="color: rgba(255,255,255,0.7); margin: 8px 0 0; font-size: 14px;">Podlahy beeezstarostí</p>
          </div>
          <div style="background: #f8f7f5; padding: 32px; border-radius: 0 0 8px 8px; border: 1px solid #efefed; border-top: none;">
            <h2 style="color: #000; font-size: 20px; margin: 0 0 16px;">Děkujeme za přihlášku, ${eJmeno}!</h2>
            <p style="color: #3d3d3a; line-height: 1.7; margin: 0 0 16px;">Vaši přihlášku jsme dostali${ePozice ? ` na pozici <strong>${ePozice}</strong>` : ''}. Ozveme se vám co nejdříve — obvykle do pár pracovních dní.</p>
            <p style="color: #3d3d3a; line-height: 1.7; margin: 0 0 24px;">Mezitím se na nás klidně podívejte na webu nebo nám zavolejte.</p>
            <div style="background: white; border-radius: 8px; padding: 20px 24px; border: 1px solid #efefed; margin-bottom: 24px;">
              <p style="margin: 0 0 8px; color: #9a9a96; font-size: 12px; text-transform: uppercase; letter-spacing: 0.05em;">Přímý kontakt</p>
              <a href="tel:+420790388487" style="color: #154C86; font-weight: 800; font-size: 20px; text-decoration: none;">+420 790 388 487</a>
              <p style="margin: 6px 0 0; color: #9a9a96; font-size: 13px;">Adam Hajdušek — Po–Pá 8:00–16:30</p>
            </div>
            <p style="color: #9a9a96; font-size: 13px; margin: 0;">pokládámeee.cz · Moravskoslezský, Zlínský a Olomoucký kraj</p>
          </div>
        </div>
      `,
    })
    } catch (err) {
      console.error('Potvrzovací email uchazeči selhal:', err)
    }
  } else {
    // --- Email Adamovi: nová poptávka podlahy ---
    const adresa = [ulice, mesto, psc].filter(Boolean).join(', ')
    const eAdresa = escapeHtml(adresa)

    try {
    await resend.emails.send({
      from: 'no-reply@pokladameee.cz',
      to: ['adam.hajdusek@pokladameee.cz', 'lucie.durcakova@pokladameee.cz'],
      subject: `Nová poptávka — ${celeJmeno}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 32px;">
          <div style="background: #154C86; padding: 24px 32px; border-radius: 8px 8px 0 0;">
            <h1 style="color: white; margin: 0; font-size: 22px;">Nová poptávka z webu</h1>
          </div>
          <div style="background: #f8f7f5; padding: 32px; border-radius: 0 0 8px 8px; border: 1px solid #efefed; border-top: none;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr><td style="padding: 8px 0; color: #9a9a96; font-size: 13px; width: 120px;">Jméno</td><td style="padding: 8px 0; font-weight: 700;">${eCeleJmeno}</td></tr>
              <tr><td style="padding: 8px 0; color: #9a9a96; font-size: 13px;">Email</td><td style="padding: 8px 0;"><a href="mailto:${eEmail}" style="color: #154C86;">${eEmail}</a></td></tr>
              <tr><td style="padding: 8px 0; color: #9a9a96; font-size: 13px;">Telefon</td><td style="padding: 8px 0;"><a href="tel:${eTelefon}" style="color: #154C86; font-weight: 700;">${eTelefon}</a></td></tr>
              ${eAdresa ? `<tr><td style="padding: 8px 0; color: #9a9a96; font-size: 13px;">Adresa</td><td style="padding: 8px 0;">${eAdresa}</td></tr>` : ''}
              ${eZprava ? `<tr><td style="padding: 8px 0; color: #9a9a96; font-size: 13px; vertical-align: top;">Zpráva</td><td style="padding: 8px 0;">${eZprava}</td></tr>` : ''}
            </table>
            <div style="margin-top: 24px; padding-top: 24px; border-top: 1px solid #efefed;">
              <a href="mailto:${eEmail}" style="background: #FF8800; color: white; padding: 12px 24px; border-radius: 6px; text-decoration: none; font-weight: 700; font-size: 15px;">Odpovědět zákazníkovi</a>
            </div>
          </div>
        </div>
      `,
    })
    adamEmailOk = true
    } catch (err) {
      console.error('Email Adamovi (poptávka) selhal:', err)
    }

    // --- Potvrzovací email zákazníkovi ---
    try {
    await resend.emails.send({
      from: 'no-reply@pokladameee.cz',
      to: email,
      subject: 'Přijali jsme vaši poptávku — pokládámeee.cz',
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 32px;">
          <div style="background: #154C86; padding: 24px 32px; border-radius: 8px 8px 0 0;">
            <h1 style="color: white; margin: 0; font-size: 22px;">pokládám<span style="color: #FF8800;">eee</span>.cz</h1>
            <p style="color: rgba(255,255,255,0.7); margin: 8px 0 0; font-size: 14px;">Podlahy beeezstarostí</p>
          </div>
          <div style="background: #f8f7f5; padding: 32px; border-radius: 0 0 8px 8px; border: 1px solid #efefed; border-top: none;">
            <h2 style="color: #000; font-size: 20px; margin: 0 0 16px;">Děkujeme za vaši poptávku, ${escapeHtml(String(jmeno).split(' ')[0])}!</h2>
            <p style="color: #3d3d3a; line-height: 1.7; margin: 0 0 24px;">Vaši zprávu jsme přijali. Adam se vám ozve co nejdříve — obvykle do 24 hodin. Zaměření je <strong>zdarma</strong>.</p>
            <div style="background: white; border-radius: 8px; padding: 20px 24px; border: 1px solid #efefed; margin-bottom: 24px;">
              <p style="margin: 0 0 8px; color: #9a9a96; font-size: 12px; text-transform: uppercase; letter-spacing: 0.05em;">Přímý kontakt</p>
              <a href="tel:+420790388487" style="color: #154C86; font-weight: 800; font-size: 20px; text-decoration: none;">+420 790 388 487</a>
              <p style="margin: 6px 0 0; color: #9a9a96; font-size: 13px;">Adam Hajdušek — Po–Pá 8:00–16:30</p>
            </div>
            <p style="color: #9a9a96; font-size: 13px; margin: 0;">pokládámeee.cz · Moravskoslezský, Zlínský a Olomoucký kraj</p>
          </div>
        </div>
      `,
    })
    } catch (err) {
      console.error('Potvrzovací email zákazníkovi selhal:', err)
    }
  }

  // Pokud selhalo ERP, webhook (Make) i notifikace Adamovi, nemáme poptávku
  // zaznamenanou vůbec nikde — zákazník to musí vědět a zavolat přímo.
  if (!erpOk && !webhookOk && !adamEmailOk) {
    return NextResponse.json(
      { error: 'Poptávku se nepodařilo doručit. Zavolejte nám prosím přímo na +420 790 388 487.' },
      { status: 502 }
    )
  }

  return NextResponse.json({ success: true })
}
