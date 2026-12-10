'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import FormatovanyText from '@/app/components/FormatovanyText'
import { pushDataLayerEvent } from '@/lib/gtm'
import { nactiUtm } from '@/lib/utm'
import { onlyLetters, onlyPlace, onlyPhoneChars } from '@/lib/formInput'
import type { KarieraStranka } from '@/lib/kariera-data'

type FormData = {
  jmeno: string
  prijmeni: string
  email: string
  telefon: string
  mesto: string
  zprava: string
  kontrolni_pole: string
  souhlas: boolean
}

const EMPTY: FormData = { jmeno: '', prijmeni: '', email: '', telefon: '', mesto: '', zprava: '', kontrolni_pole: '', souhlas: false }

export default function KarieraKontaktForm({ poziceNazev, texty }: { poziceNazev?: string; texty?: KarieraStranka | null }) {
  const router = useRouter()
  const [form, setForm] = useState<FormData>(EMPTY)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const set = (field: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [field]: e.target.value }))

  const setFiltered = (field: keyof FormData, filter: (v: string) => string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm(f => ({ ...f, [field]: filter(e.target.value) }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (form.kontrolni_pole) return
    if (!form.souhlas) {
      setError(texty?.formChybaSouhlas || 'Pro odeslání musíš souhlasit se zpracováním osobních údajů.')
      return
    }
    setLoading(true)
    setError(null)
    try {
      const res = await fetch('/api/kontakt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          typ: 'kariera',
          utm: nactiUtm(),
          ...(poziceNazev ? { pozice: poziceNazev } : {}),
        }),
      })
      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || 'Neznámá chyba')
      }
      pushDataLayerEvent('formular_odeslani', {
        typ_formulare: 'kariera',
        ...(poziceNazev ? { pozice: poziceNazev } : {}),
      })
      router.push('/dekujeme-kariera')
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Nepodařilo se odeslat formulář. Zkuste to prosím znovu.')
    } finally {
      setLoading(false)
    }
  }

  const inputStyle = {
    width: '100%',
    padding: '12px 16px',
    border: '1px solid #ddd',
    borderRadius: 8,
    fontSize: 15,
    outline: 'none',
  }

  return (
    <section style={{ background: '#F8F5F0', padding: '80px 0' }}>
      <div className="container" style={{ maxWidth: 720 }}>
        <h2 className="section-title" style={{ marginBottom: 12 }}>
          <FormatovanyText value={texty?.formNadpis} fallback="Máš zájem? Napiš nám" />
        </h2>
        <p style={{ fontSize: 16, color: '#555', lineHeight: 1.7, marginBottom: 40 }}>
          <FormatovanyText value={texty?.formText} fallback="Ať už jsi z Ostravy, Opavy, Havířova nebo okolí – se zkušenostmi nebo chutí se vše naučit, dej nám o sobě vědět! Ozvi se nám – stačí vyplnit krátký formulář." />
        </p>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Honeypot proti botům — schválně obecný název, ať ho prohlížeč/správce hesel neinterpretuje jako pole na URL/web a nevyplní ho sám */}
          <input name="kontrolni_pole" style={{ position: 'absolute', left: -9999, width: 1, height: 1, opacity: 0, overflow: 'hidden' }} value={form.kontrolni_pole} onChange={set('kontrolni_pole')} tabIndex={-1} autoComplete="off" aria-hidden="true" />

          <div className="kariera-form-grid-2col">
            <input style={inputStyle} type="text" placeholder={texty?.formJmeno || 'Jméno *'} required value={form.jmeno} onChange={setFiltered('jmeno', onlyLetters)} />
            <input style={inputStyle} type="text" placeholder={texty?.formPrijmeni || 'Příjmení *'} required value={form.prijmeni} onChange={setFiltered('prijmeni', onlyLetters)} />
          </div>
          <div className="kariera-form-grid-2col">
            <input style={inputStyle} type="email" placeholder={texty?.formEmail || 'E-mail *'} required value={form.email} onChange={set('email')} />
            <input style={inputStyle} type="tel" inputMode="tel" placeholder={texty?.formTelefon || 'Telefon *'} required value={form.telefon} onChange={setFiltered('telefon', onlyPhoneChars)} />
          </div>
          <input style={inputStyle} type="text" placeholder={texty?.formMesto || 'Z jakého jsi města?'} value={form.mesto} onChange={setFiltered('mesto', onlyPlace)} />
          <textarea
            style={{ ...inputStyle, resize: 'vertical' }}
            placeholder={texty?.formZprava || 'Zkušenost a motivace pro práci s podlahami.'}
            rows={4}
            value={form.zprava}
            onChange={set('zprava')}
          />
          <label style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: 14, color: '#555', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={form.souhlas}
              onChange={e => setForm(f => ({ ...f, souhlas: e.target.checked }))}
              style={{ accentColor: 'var(--orange)', flexShrink: 0, marginTop: 2 }}
            />
            <span>
              <FormatovanyText value={texty?.formSouhlas} fallback="Souhlasím se zpracováním osobních údajů dle" />{' '}
              <a href="/ochrana-osobnich-udaju" style={{ color: 'var(--orange)' }}><FormatovanyText vOdkazu value={texty?.formSouhlasOdkaz} fallback="zásad ochrany osobních údajů" /></a>
            </span>
          </label>
          {error && <p style={{ color: '#c00', fontSize: 14 }}>{error}</p>}
          <div>
            <button
              type="submit"
              disabled={loading}
              className="btn-primary"
              style={{ borderRadius: 10, padding: '15px 32px', opacity: loading ? 0.7 : 1 }}
            >
              {loading ? (texty?.formOdesilam || 'Odesílám...') : <span><FormatovanyText vOdkazu value={texty?.formTlacitko} fallback="Odeslat přihlášku" /></span>}
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}
