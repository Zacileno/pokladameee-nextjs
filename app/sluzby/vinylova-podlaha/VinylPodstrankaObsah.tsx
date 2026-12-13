import type { Metadata } from 'next'
import Tlacitko from '@/app/components/Tlacitko'
import Header from '@/app/components/Header'
import Footer from '@/app/components/Footer'
import BenefityGrid from '@/app/components/BenefityGrid'
import KontaktSekce from '@/app/components/KontaktSekce'
import ReferenceSekce from '@/app/components/ReferenceSekce'
import PostupKroky from '@/app/components/PostupKroky'
import MapaSekce from '@/app/components/MapaSekce'
import RealizaceGalerie from '@/app/components/RealizaceGalerie'
import BrandIcon, { IkonaText } from '@/app/components/BrandIcon'
import JsonLd from '@/app/components/JsonLd'
import FaqItem from './FaqItem'
import { SOCIAL_OBRAZEK } from '@/lib/socialObrazek'
import { client, KONTAKT_SEKCE_QUERY } from '@/lib/sanity'
import { VINYL_ISTRIP, type VinylPodstranka } from '@/lib/vinylPodstranky'

const WEB = 'https://www.pokladameee.cz'

export function vinylPodstrankaMetadata(p: VinylPodstranka): Metadata {
  return {
    title: p.seoTitle,
    description: p.seoDescription,
    openGraph: {
      title: `${p.seoTitle} | pokládámeee.cz`,
      description: p.seoDescription,
      url: `${WEB}${p.url}`,
      images: SOCIAL_OBRAZEK,
    },
    alternates: { canonical: `${WEB}${p.url}` },
  }
}

// Šablona podstránek /sluzby/vinylova-podlaha/click a /lepena — vzhled jako hlavní stránka vinylu
export default async function VinylPodstrankaObsah({ p }: { p: VinylPodstranka }) {
  const kontaktSekce = await client.fetch(KONTAKT_SEKCE_QUERY).catch(() => null)
  const barvaAno = 'var(--orange)'
  const barvaJinak = 'var(--blue)'

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Domů', item: WEB },
            { '@type': 'ListItem', position: 2, name: 'Služby', item: `${WEB}/sluzby` },
            { '@type': 'ListItem', position: 3, name: 'Vinylová podlaha', item: `${WEB}/sluzby/vinylova-podlaha` },
            { '@type': 'ListItem', position: 4, name: p.drobecek, item: `${WEB}${p.url}` },
          ],
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: p.faq.map(f => ({
            '@type': 'Question',
            name: f.otazka,
            acceptedAnswer: { '@type': 'Answer', text: f.odpoved },
          })),
        }}
      />

      <Header opaque />

      {/* HERO */}
      <section style={{ background: 'var(--blue)', paddingTop: 'calc(100px + var(--hlavicka-navic))', paddingBottom: 0, overflow: 'hidden' }}>
        <div className="container">
          <div className="hero-sluzby-grid" style={{ paddingBottom: 64 }}>
            <div>
              <nav className="hero-drobecky" aria-label="Drobečková navigace" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, fontSize: 13, color: 'rgba(255,255,255,0.6)', marginBottom: 16 }}>
                <a href="/" style={{ color: 'rgba(255,255,255,0.75)' }}>Domů</a>
                <span>›</span>
                <a href="/sluzby" style={{ color: 'rgba(255,255,255,0.75)' }}>Služby</a>
                <span>›</span>
                <a href="/sluzby/vinylova-podlaha" style={{ color: 'rgba(255,255,255,0.75)' }}>Vinylová podlaha</a>
                <span>›</span>
                <span>{p.drobecek}</span>
              </nav>
              <p style={{ fontSize: 13, fontWeight: 600, letterSpacing: '2px', color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase', marginBottom: 16 }}>
                {p.heroStitek}
              </p>
              <h1 style={{ fontSize: 'clamp(34px, 4.6vw, 50px)', fontWeight: 900, color: 'white', lineHeight: 1.1, marginBottom: 20 }}>
                {p.heroNadpis}
              </h1>
              <p style={{ fontSize: 18, color: 'rgba(255,255,255,0.8)', lineHeight: 1.7, marginBottom: 12, maxWidth: 520 }}>
                {p.heroPodnadpis}
              </p>
              <p style={{ fontSize: 15, color: 'var(--orange)', fontWeight: 700, marginBottom: 36 }}>
                <IkonaText text={p.heroBadge} size={30} tone="onBlue" />
              </p>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <a href="#kontakt" className="btn-primary" style={{ borderRadius: 10, padding: '15px 28px' }}>
                  <Tlacitko klic="poptavkaVinyl" fallback="Nezávazná poptávka" />
                </a>
                <a href="tel:+420790388487" style={{
                  display: 'inline-flex', alignItems: 'center', gap: 8,
                  background: 'rgba(255,255,255,0.12)', color: 'white',
                  fontWeight: 700, fontSize: 16, padding: '14px 24px',
                  borderRadius: 10, border: '1px solid rgba(255,255,255,0.25)',
                  textDecoration: 'none',
                }}>
                  <BrandIcon emoji="📞" size={24} tone="onBlue" fill="#316195" />
                  +420 790 388 487
                </a>
              </div>
            </div>
            <div style={{ position: 'relative' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={p.heroFoto}
                alt={p.heroFotoAlt}
                style={{ borderRadius: '12px 12px 0 0', width: '100%', height: '100%', objectFit: 'cover', minHeight: 320 }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* IKONOVÝ STRIP */}
      <section style={{ background: 'white', borderBottom: '1px solid var(--gray-100)' }}>
        <div className="container">
          <div className="sluzby-istripgrid">
            {VINYL_ISTRIP.map(({ emoji, text }) => (
              <div key={text} className="sluzby-istrip-item">
                <BrandIcon emoji={emoji} size={48} />
                <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--gray-700)', lineHeight: 1.3 }}>{text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CO TO JE + V KOSTCE */}
      <section className="section">
        <div className="container">
          <div className="typy-grid" style={{ alignItems: 'start' }}>
            <div style={{ minWidth: 0 }}>
              <h2 className="section-title" style={{ marginBottom: 20 }}>{p.uvodNadpis}</h2>
              {p.uvodOdstavce.map((o, i) => (
                <p key={i} style={{ fontSize: 16, lineHeight: 1.8, color: 'var(--gray-700)', marginBottom: 16 }}>{o}</p>
              ))}
            </div>
            <div className="v-kostce" style={{ minWidth: 0, background: '#fff', borderRadius: 12, boxShadow: '0 2px 12px rgba(0,0,0,0.08)', borderLeft: '4px solid var(--orange)' }}>
              <h3 style={{ fontSize: 20, fontWeight: 800, marginBottom: 16 }}>{p.vKostceNadpis}</h3>
              <dl style={{ margin: 0 }}>
                {p.vKostce.map(r => (
                  <div key={r.pojem} style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 40%) minmax(0, 1fr)', overflowWrap: 'anywhere', gap: 12, padding: '10px 0', borderBottom: '1px solid var(--gray-100)', fontSize: 15 }}>
                    <dt style={{ fontWeight: 700, color: 'var(--gray-700)' }}>{r.pojem}</dt>
                    <dd style={{ margin: 0, color: 'var(--gray-700)' }}>{r.hodnota}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* KDY ZVOLIT */}
      <section className="section" style={{ background: 'var(--gray-50)' }}>
        <div className="container">
          <h2 className="section-title" style={{ marginBottom: 8 }}>{p.kdyNadpis}</h2>
          <p className="section-subtitle" style={{ marginBottom: 40 }}>{p.kdyPodnadpis}</p>
          <div className="typy-grid">
            {[{ blok: p.kdyAno, barva: barvaAno }, { blok: p.kdyJinak, barva: barvaJinak }].map(({ blok, barva }) => (
              <div key={blok.nadpis} style={{ background: '#fff', borderRadius: 12, boxShadow: '0 2px 12px rgba(0,0,0,0.08)', padding: 32, borderLeft: `4px solid ${barva}` }}>
                <h3 style={{ fontSize: 20, fontWeight: 800, marginBottom: 16 }}>{blok.nadpis}</h3>
                <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {blok.body.map(b => (
                    <li key={b} style={{ fontSize: 15, color: 'var(--gray-700)', display: 'flex', gap: 8, lineHeight: 1.5 }}>
                      <span style={{ color: barva, fontWeight: 700 }}>✓</span><span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p style={{ marginTop: 24, fontSize: 16 }}>
            <a href={p.kdyJinak.odkaz} style={{ color: 'var(--blue)', fontWeight: 700 }}>{p.kdyJinak.odkazText} →</a>
            <span style={{ color: 'var(--gray-400)', margin: '0 12px' }}>·</span>
            <a href="/sluzby/vinylova-podlaha" style={{ color: 'var(--blue)', fontWeight: 700 }}>Všechny vinylové podlahy →</a>
          </p>
        </div>
      </section>

      <BenefityGrid benefity={p.benefity} nadpisSecce={p.benefityNadpis} />

      {/* POSTUP POKLÁDKY */}
      <section className="section" style={{ background: '#FFF5E8' }}>
        <div className="container">
          <h2 className="section-title" style={{ marginBottom: 8 }}>{p.krokyNadpis}</h2>
          <p className="section-subtitle" style={{ marginBottom: 40 }}>{p.krokyPodnadpis}</p>
          <PostupKroky kroky={p.kroky} />
        </div>
      </section>

      <RealizaceGalerie fotky={p.galerie} podlaha="Vinylová podlaha" />

      <ReferenceSekce video={false} />

      <MapaSekce />

      {/* FAQ */}
      <section className="section" style={{ background: 'var(--gray-50)' }}>
        <div className="container">
          <h2 className="section-title" style={{ textAlign: 'center', marginBottom: 8 }}>Časté dotazy</h2>
          <p className="section-subtitle" style={{ textAlign: 'center', margin: '0 auto 48px' }}>Odpovídáme na to, co zákazníci řeší nejčastěji.</p>
          <div className="faq-list">
            {p.faq.map(f => (
              <FaqItem key={f.otazka} otazka={f.otazka} odpoved={f.odpoved} />
            ))}
          </div>
        </div>
      </section>

      <KontaktSekce kontakt={kontaktSekce} />

      <Footer />
    </>
  )
}
