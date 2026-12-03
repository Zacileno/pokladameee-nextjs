import Tlacitko from '@/app/components/Tlacitko'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import {
  client,
  HERO_IKONKY_QUERY, SLUZBY_SEKCE_QUERY,
  OBECNE_NASTAVENI_QUERY, KONTAKT_SEKCE_QUERY,
} from '../../../lib/sanity'
import { KRAJE, getKraj } from '../../../lib/lokality'
import { adresaKraje, adresaMesta, nactiKraj, nactiNazvy } from '../../../lib/lokality-sanity'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import VyhodySekce from '../../components/VyhodySekce'
import SluzbySekce from '../../components/SluzbySekce'
import ReferenceSekce from '../../components/ReferenceSekce'
import KontaktSekce from '../../components/KontaktSekce'
import CeduleVejir from '../../components/CeduleVejir'
import { recenzeKraje } from '../../../lib/mapaPiny'
import FormatovanyText from '../../components/FormatovanyText'
import FormatovaneOdstavce from '../../components/FormatovaneOdstavce'

export const revalidate = 0
export const dynamicParams = false

export function generateStaticParams() {
  return KRAJE.map(k => ({ kraj: k.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ kraj: string }> }): Promise<Metadata> {
  const { kraj: slug } = await params
  const kraj = getKraj(slug)
  if (!kraj) return {}
  const url = `https://www.pokladameee.cz/lokality/${kraj.slug}`
  const texty = await nactiKraj(kraj.slug)
  const title = texty?.seoTitle || `Pokládka podlah – ${kraj.nazev}`
  const description = texty?.seoDescription || `Pokládka vinylových, PVC, kobercových i dřevěných podlah ${kraj.vKraji}. Zaměření zdarma, odvoz staré podlahy a u vás do 48 hodin.`
  return {
    title,
    description,
    openGraph: { title: `${title} | pokládámeee.cz`, description, url },
    alternates: { canonical: url },
  }
}

export default async function KrajPage({ params }: { params: Promise<{ kraj: string }> }) {
  const { kraj: slug } = await params
  const kraj = getKraj(slug)
  if (!kraj) notFound()

  const [texty, nazevLokality] = await Promise.all([nactiKraj(kraj.slug), nactiNazvy()])
  const nazev = texty?.nazev || kraj.nazev

  let heroIkonkyData: any = null
  let sluzbySekce: any = null
  let obecneNastaveni: any = null
  let kontaktSekce: any = null
  try {
    ;[heroIkonkyData, sluzbySekce, obecneNastaveni, kontaktSekce] = await Promise.all([
      client.fetch(HERO_IKONKY_QUERY),
      client.fetch(SLUZBY_SEKCE_QUERY),
      client.fetch(OBECNE_NASTAVENI_QUERY),
      client.fetch(KONTAKT_SEKCE_QUERY),
    ])
  } catch {}

  return (
    <>
      <Header opaque />
      <main>
        {/* HERO */}
        <section style={{ background: 'white', paddingTop: 'calc(128px + var(--hlavicka-navic))', paddingBottom: 48 }}>
          <div className="container">
            <p style={{ fontSize: 14, fontWeight: 600, marginBottom: 20 }}>
              <a href="/" style={{ color: 'var(--orange)' }}>Domů</a>
              <span style={{ color: 'var(--gray-400)' }}> / </span>
              <a href="/lokality" style={{ color: 'var(--orange)' }}>Lokality</a>
              <span style={{ color: 'var(--gray-400)' }}> / {nazev}</span>
            </p>
            <div className="kraj-hero-grid">
              <div className="kraj-hero-text">
                <h1 style={{ fontSize: 'clamp(32px, 4.4vw, 50px)', fontWeight: 900, color: 'var(--black)', lineHeight: 1.1, marginBottom: 28 }}>
                  <FormatovanyText value={texty?.nadpis} fallback={<>Pokládám<span style={{ color: 'var(--orange)' }}>eee</span> podlahy – {kraj.nazev}</>} />
                </h1>
                <div className="kraj-perex">
                  <FormatovaneOdstavce value={texty?.perex} fallback={<>
                  <p>
                    <strong>Hledáte novou podlahu</strong>, která vydrží každodenní provoz rodiny, dětí i domácích mazlíčků?
                    Pokládáme vinylové, PVC, kobercové i dřevěné podlahy po celém kraji — {kraj.oblast}.
                  </p>
                  <p>
                    <strong>Přijedeme k vám a zaměříme zdarma</strong>, poradíme s výběrem materiálu a připravíme kalkulaci.
                    Starou podlahu odvezeme a ekologicky zlikvidujeme, připravíme podklad a novou podlahu položíme. Po sobě uklidíme.
                  </p>
                  <p>
                    Jezdíme <strong>i do menších obcí</strong>. Vyplňte formulář a ozveme se vám s nejbližším volným termínem.
                  </p>
                  </>} />
                </div>
                <a href="#kontakt" className="btn-primary kraj-cta" style={{ marginTop: 32, padding: '16px 32px' }}><Tlacitko klic="lokalityZamereni" fallback="Chci zaměření zdarma" /></a>
              </div>
              <CeduleVejir text={texty?.cedule || kraj.nazev} klic={adresaKraje(kraj.slug)} recenze={recenzeKraje(kraj.slug)} />
            </div>

            {/* MĚSTA — proklik na podstránku města */}
            <div className="kraj-mesta">
              <div className="kraj-mesta-grid">
                {kraj.mesta.map(m => (
                  <a key={m.slug} href={`/lokality/${kraj.slug}/${m.slug}`} className="kraj-mesto">{nazevLokality(adresaMesta(kraj.slug, m.slug), m.nazev)}</a>
                ))}
              </div>
              <p style={{ fontSize: 14, marginTop: 16 }}><FormatovanyText value={texty?.mestaText} fallback={<>A v dalších městech a obcích {kraj.vKraji}…</>} /></p>
            </div>
          </div>
        </section>

        <VyhodySekce ikonky={heroIkonkyData?.ikonky} />
        <SluzbySekce data={sluzbySekce} />
        <ReferenceSekce />
        <KontaktSekce kontakt={kontaktSekce} />
      </main>
      <Footer nastaveni={obecneNastaveni} />
    </>
  )
}
