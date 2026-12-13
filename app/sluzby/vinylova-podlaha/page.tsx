import Tlacitko from '@/app/components/Tlacitko'
import type { Metadata } from 'next'
import { SOCIAL_OBRAZEK } from '@/lib/socialObrazek'
import Header from '@/app/components/Header'
import Footer from '@/app/components/Footer'
import BenefityGrid from '@/app/components/BenefityGrid'
import KontaktSekce from '@/app/components/KontaktSekce'
import ReferenceSekce from '@/app/components/ReferenceSekce'
import PostupKroky from '@/app/components/PostupKroky'
import MapaSekce from '@/app/components/MapaSekce'
import RealizaceGalerie from '@/app/components/RealizaceGalerie'
import { REALIZACE } from '@/lib/realizace'
import BrandIcon, { IkonaText } from '@/app/components/BrandIcon'
import FormatovanyText from '@/app/components/FormatovanyText'
import FaqItem from './FaqItem'
import VideaSekce from '@/app/components/VideaSekce'
import { SHORTS_VINYL } from '@/lib/videa'
import { client, BF_TERMIN_QUERY, VINYLOVA_PODLAHA_QUERY, KONTAKT_SEKCE_QUERY } from '@/lib/sanity'
import { bfBezi } from '@/lib/black-friday'
import { prostyText, type RT } from '@/lib/prostyText'

export const revalidate = 0

export const metadata: Metadata = {
  title: 'Vinylová podlaha — pokládka a montáž',
  description: 'Profesionální pokládka vinylových podlah v Moravskoslezském, Zlínském a Olomouckém kraji. Lepená i plovoucí varianta, zaměření zdarma do 48 hodin, hotovo, než se nadějeteee. Odvoz staré podlahy zdarma.',
  openGraph: {
    title: 'Vinylová podlaha — pokládka a montáž | pokládámeee.cz',
    description: 'Profesionální pokládka vinylových podlah v Moravskoslezském, Zlínském a Olomouckém kraji. Zaměření zdarma do 48 hodin, hotovo, než se nadějeteee.',
    url: 'https://www.pokladameee.cz/sluzby/vinylova-podlaha',
    images: SOCIAL_OBRAZEK,
  },
  alternates: { canonical: 'https://www.pokladameee.cz/sluzby/vinylova-podlaha' },
}

const BENEFITY = [
  { emoji: '💧', nadpis: 'Voděodolný', text: 'Odolává vlhkosti — vhodný do koupelny, kuchyně i předsíně' },
  { emoji: '🔇', nadpis: 'Tichý a příjemný', text: 'Tlumí kroky, příjemný na chůzi, teplý na dotek' },
  { emoji: '🎨', nadpis: 'Stovky dekorů', text: 'Imitace dřeva, kamene, betonu i moderní neutrální odstíny' },
  { emoji: '🏠', nadpis: 'Podlahové topení', text: 'Kompatibilní s teplovodním i elektrickým vytápěním (lepená verze)' },
]

const KROKY = [
  { nadpis: 'Zavoláte nebo napíšete', text: 'Do 48 h přijedeme na zaměření — bez závazku a zdarma.' },
  { nadpis: 'Vyberete materiál', text: 'Přivezeme vzorník, poradíme s výběrem a barvou.' },
  { nadpis: 'Položíme a uklidíme', text: 'Profesionální pokládka, odpad ekologicky zlikvidujeme.' },
]

const ISTRIP = [
  { emoji: '📐', text: 'Zaměření zdarma' },
  { emoji: '⚡', text: 'U vás do 48 hodin' },
  { emoji: '🚛', text: 'Odvoz staré podlahy zdarma' },
  { emoji: '🛡️', text: 'Záruka na práci' },
  { emoji: '📍', text: 'MSK, Zlínský i Olomoucký kraj' },
]

const TYPY = [
  {
    nazev: 'Vinylová lepená podlaha',
    badge: 'Naše hlavní specializace',
    popis: 'Lepený vinyl se přilepí přímo k podkladu speciálním lepidlem. Je stabilní, tichý a ideální pro podlahové topení. Pracujeme s prémiovými kolekcemi od ověřených výrobců.',
    vyhody: ['Vhodný pro podlahové topení', 'Maximální stabilita a ticho', 'Do koupelny, kuchyně i předsíně'],
    barva: 'orange',
  },
  {
    nazev: 'Plovoucí vinyl (click)',
    badge: '',
    popis: 'Click vinyl se spojuje zámkovým systémem bez lepidla. Rychlá montáž, snadná výměna. Vhodný do obývacích pokojů, ložnic a dětských pokojů.',
    vyhody: ['Rychlá a čistá montáž', 'Snadná oprava poškozených dílů', 'Vhodný pro DIY demontáž'],
    barva: 'blue',
  },
]

const FAQ = [
  {
    otazka: 'Jaký je rozdíl mezi lepeným a plovoucím vinylem?',
    odpoved: 'Lepený vinyl se přilepí přímo k podkladu — je stabilnější, tišší a ideální pro podlahové topení. Plovoucí (click) vinyl se spojuje zámkovým systémem bez lepidla, takže je rychlejší na montáž a snáze se vyměňuje. Pro většinu domácností doporučujeme lepenou variantu.',
  },
  {
    otazka: 'Jak dlouho trvá pokládka podlahy?',
    odpoved: 'Průměrný pokoj (20–25 m²) zvládneme za jeden pracovní den. Počítejte s tím, že zahrnujeme i demontáž staré podlahy a přípravu podkladu. Přesný harmonogram domluvíme na zaměření.',
  },
  {
    otazka: 'Musím si zajistit odvoz staré podlahy?',
    odpoved: 'Ne — odvoz a ekologická likvidace staré podlahy je součástí naší ceny. Nemusíte řešit kontejner ani odvoz.',
  },
  {
    otazka: 'Je vinylová podlaha vhodná do koupelny?',
    odpoved: 'Ano, lepený vinyl je 100% voděodolný a výborně snáší vlhkost. Používáme ho pravidelně do koupelen, kuchyní i předsíní. Plovoucí variantu do trvale vlhkých prostor nedoporučujeme.',
  },
  {
    otazka: 'Funguje vinyl s podlahovým topením?',
    odpoved: 'Lepená vinylová podlaha je plně kompatibilní s teplovodním i elektrickým podlahovým topením. Plovoucí variantu s topením kombinovat nelze — u té doporučujeme jiný materiál.',
  },
]

// podstránka typu vinylu podle názvu karty (texty karet jsou v Sanity)
const odkazTypu = (nazev?: RT): string | null => {
  const n = prostyText(nazev).toLowerCase()
  if (n.includes('lep')) return '/sluzby/vinylova-podlaha/lepena'
  if (/click|zámk|plovouc|spc/.test(n)) return '/sluzby/vinylova-podlaha/click'
  return null
}

type Typ = { nazev?: RT; badge?: RT; popis?: RT; vyhody?: RT[]; barva?: string }
type Krok = { nadpis?: RT; text?: RT }
type Istrip = { emoji?: string; text?: RT }
type Benefit = { emoji?: string; nadpis?: RT; text?: RT }
type FaqEntry = { otazka?: RT; odpoved?: RT }

type VinylData = {
  heroStitek?: RT
  heroNadpis?: RT
  heroPodnadpis?: RT
  heroBadge?: RT
  heroFotkaUrl?: string
  istrip?: Istrip[]
  typyNadpis?: RT
  typyPodnadpis?: RT
  typy?: Typ[]
  benefityNadpis?: RT
  benefity?: Benefit[]
  krokyNadpis?: RT
  krokyPodnadpis?: RT
  kroky?: Krok[]
  referenceHodnoceni?: number
  referenceCitace?: string
  referenceJmeno?: string
  galerieNadpis?: RT
  galeriePodnadpis?: RT
  faqNadpis?: RT
  faqPodnadpis?: RT
  faq?: FaqEntry[]
}

export default async function VinylovaPodlahaPage() {
  let data: VinylData | null = null
  let kontaktSekce: any = null
  try {
    ;[data, kontaktSekce] = await Promise.all([
      client.fetch<VinylData>(VINYLOVA_PODLAHA_QUERY),
      client.fetch(KONTAKT_SEKCE_QUERY),
    ])
  } catch {}

  const heroNadpis = data?.heroNadpis || 'Vinylová podlaha — pokládka a montáž'
  const heroPodnadpis = data?.heroPodnadpis || 'Lepená i plovoucí — přijedeme zaměřit do 48 hodin, poradíme s výběrem a profesionálně položíme.'
  const heroBadge = data?.heroBadge || '🚛 Odvoz staré podlahy zdarma'
  const heroFotkaUrl = data?.heroFotkaUrl || null

  const istrip = data?.istrip?.length ? data.istrip : ISTRIP
  const typyNadpis = data?.typyNadpis || 'Typy vinylových podlah'
  const typyPodnadpis = data?.typyPodnadpis || 'Pomůžeme vybrat variantu, která sedí vašemu prostoru a životnímu stylu.'
  const typy = data?.typy?.length ? data.typy : TYPY

  const benefityNadpis = data?.benefityNadpis || 'Proč zvolit vinylovou podlahu?'
  const benefity = data?.benefity?.length ? data.benefity : BENEFITY

  const krokyNadpis = data?.krokyNadpis || 'Jak to probíhá'
  const krokyPodnadpis = data?.krokyPodnadpis || 'Od prvního kontaktu po hotovou podlahu — bez stresu.'
  const kroky = data?.kroky?.length ? data.kroky : KROKY
  const faq = data?.faq?.length ? data.faq : FAQ

  const bfTermin = await client.fetch<{ konecAkce?: string; zacatekAkce?: string } | null>(BF_TERMIN_QUERY).catch(() => null)
  const zobrazitBfBadge = bfBezi(bfTermin?.konecAkce, bfTermin?.zacatekAkce)

  return (
    <>
      <Header opaque />

      {/* HERO */}
      <section style={{ background: 'var(--blue)', paddingTop: 'calc(100px + var(--hlavicka-navic))', paddingBottom: 0, overflow: 'hidden' }}>
        <div className="container">
          <div className="hero-sluzby-grid" style={{ paddingBottom: 64 }}>
            <div>
              {zobrazitBfBadge && (
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(255,136,0,0.15)', border: '1px solid rgba(255,136,0,0.35)', borderRadius: 100, padding: '6px 16px', marginBottom: 16 }}>
                  <span style={{ fontSize: 14 }}>🔥</span>
                  <span style={{ color: 'var(--orange)', fontWeight: 700, fontSize: 13, letterSpacing: '0.05em' }}>BLACK FRIDAY SLEVA</span>
                </div>
              )}
              <p style={{ fontSize: 13, fontWeight: 600, letterSpacing: '2px', color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase', marginBottom: 16 }}>
                <FormatovanyText value={data?.heroStitek} fallback="Vinylové podlahy · MSK, Zlínsko, Olomoucko" />
              </p>
              <h1 style={{ fontSize: 'clamp(36px, 5vw, 54px)', fontWeight: 900, color: 'white', lineHeight: 1.1, marginBottom: 20 }}>
                <FormatovanyText value={heroNadpis} fallback={null} />
              </h1>
              <p style={{ fontSize: 18, color: 'rgba(255,255,255,0.8)', lineHeight: 1.7, marginBottom: 12, maxWidth: 520 }}>
                <FormatovanyText value={heroPodnadpis} fallback={null} />
              </p>
              <p style={{ fontSize: 15, color: 'var(--orange)', fontWeight: 700, marginBottom: 36 }}>
                <IkonaText text={heroBadge} size={30} tone="onBlue" />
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
                  textDecoration: 'none', transition: 'background 0.2s',
                }}>
                  <BrandIcon emoji="📞" size={24} tone="onBlue" fill="#316195" />
                  +420 790 388 487
                </a>
              </div>
            </div>
            {/* Foto realizace / placeholder */}
            <div style={{ position: 'relative' }}>
              {zobrazitBfBadge && (
                <div className="bf-sleva-badge" style={{ flexDirection: 'column', gap: 0, lineHeight: 1.1 }}>
                  <span style={{ fontSize: 11, fontWeight: 700 }}>SLEVA</span>
                  <span style={{ fontSize: 20, fontWeight: 900 }}>25&nbsp;%</span>
                </div>
              )}
              {heroFotkaUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={heroFotkaUrl}
                  alt={prostyText(heroNadpis)}
                  style={{ borderRadius: '12px 12px 0 0', width: '100%', height: '100%', objectFit: 'cover', minHeight: 320 }}
                />
              ) : (
                <div style={{
                  background: 'rgba(255,255,255,0.07)',
                  borderRadius: '12px 12px 0 0',
                  minHeight: 320,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'rgba(255,255,255,0.3)', fontSize: 14, textAlign: 'center', padding: 32,
                }}>
                  Foto realizace<br />(bude doplněno)
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* IKONOVÝ STRIP */}
      <section style={{ background: 'white', borderBottom: '1px solid var(--gray-100)' }}>
        <div className="container">
          <div className="sluzby-istripgrid">
            {istrip.map(({ emoji, text }, i) => (
              <div key={i} className="sluzby-istrip-item">
                <BrandIcon emoji={emoji} size={48} />
                <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--gray-700)', lineHeight: 1.3 }}><FormatovanyText value={text} fallback={null} /></span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TYPY PODLAH */}
      <section className="section">
        <div className="container">
          <h2 className="section-title" style={{ marginBottom: 8 }}><FormatovanyText value={typyNadpis} fallback={null} /></h2>
          <p className="section-subtitle" style={{ marginBottom: 40 }}><FormatovanyText value={typyPodnadpis} fallback={null} /></p>
          <div className="typy-grid">
            {typy.map((t, i) => {
              const barva = t.barva === 'blue' ? 'var(--blue)' : 'var(--orange)'
              const odkaz = odkazTypu(t.nazev)
              const styl = { background: '#fff', borderRadius: 12, boxShadow: '0 2px 12px rgba(0,0,0,0.08)', padding: 32, borderLeft: `4px solid ${barva}` }
              const obsah = (
                <>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16, flexWrap: 'wrap' }}>
                    <h3 style={{ fontSize: 20, fontWeight: 800 }}><FormatovanyText vOdkazu value={t.nazev} fallback={null} /></h3>
                    {prostyText(t.badge) && (
                      <span style={{ background: barva, color: '#fff', fontWeight: 700, fontSize: 12, padding: '4px 12px', borderRadius: 100, whiteSpace: 'nowrap' }}><FormatovanyText vOdkazu value={t.badge} fallback={null} /></span>
                    )}
                    {odkaz && <span className="typ-karta-sipka" aria-hidden="true">→</span>}
                  </div>
                  <p style={{ fontSize: 15, lineHeight: 1.7, color: 'var(--gray-700)', marginBottom: 16 }}>
                    <FormatovanyText vOdkazu value={t.popis} fallback={null} />
                  </p>
                  <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {(t.vyhody || []).filter(v => prostyText(v)).map((v, j) => (
                      <li key={j} style={{ fontSize: 14, color: 'var(--gray-700)', display: 'flex', gap: 8 }}>
                        <span style={{ color: barva, fontWeight: 700 }}>✓</span><span><FormatovanyText vOdkazu value={v} fallback={null} /></span>
                      </li>
                    ))}
                  </ul>
                </>
              )
              // karta lepeného a zámkového vinylu vede na svou podstránku
              return odkaz
                ? <a key={i} href={odkaz} className="typ-karta-odkaz" style={styl}>{obsah}</a>
                : <div key={i} style={styl}>{obsah}</div>
            })}
          </div>
        </div>
      </section>

      <BenefityGrid benefity={benefity} nadpisSecce={benefityNadpis} />

      {/* JAK TO PROBÍHÁ */}
      <section className="section" style={{ background: '#FFF5E8' }}>
        <div className="container">
          <h2 className="section-title" style={{ marginBottom: 8 }}><FormatovanyText value={krokyNadpis} fallback={null} /></h2>
          <p className="section-subtitle" style={{ marginBottom: 40 }}><FormatovanyText value={krokyPodnadpis} fallback={null} /></p>
          <PostupKroky kroky={kroky} />
        </div>
      </section>

      <RealizaceGalerie
        fotky={REALIZACE.vinyl}
        podlaha="Vinylová podlaha"
        nadpis={prostyText(data?.galerieNadpis) ? <FormatovanyText value={data?.galerieNadpis} fallback={null} /> : undefined}
        podnadpis={prostyText(data?.galeriePodnadpis) ? <FormatovanyText value={data?.galeriePodnadpis} fallback={null} /> : undefined}
      />

      <ReferenceSekce video={false} />

      <VideaSekce
        typ="vinylovaPodlaha"
        videa={SHORTS_VINYL}
        nadpis={<>Vinyl ve vid<span>eee</span>u</>}
        podnadpis="Proč vinyl a jak se o něj starat — za minutu."
        pozadi="#FFF5E8"
      />

      <MapaSekce />

      {/* FAQ */}
      <section className="section" style={{ background: 'var(--gray-50)' }}>
        <div className="container">
          <h2 className="section-title" style={{ textAlign: 'center', marginBottom: 8 }}><FormatovanyText value={data?.faqNadpis} fallback="Časté dotazy" /></h2>
          <p className="section-subtitle" style={{ textAlign: 'center', margin: '0 auto 48px' }}><FormatovanyText value={data?.faqPodnadpis} fallback="Odpovídáme na to, co zákazníci řeší nejčastěji." /></p>
          <div className="faq-list">
            {faq.map((f, i) => (
              <FaqItem
                key={i}
                otazka={<FormatovanyText vOdkazu value={f.otazka} fallback={null} />}
                odpoved={<FormatovanyText value={f.odpoved} fallback={null} />}
              />
            ))}
          </div>
        </div>
      </section>

      <KontaktSekce kontakt={kontaktSekce} />

      <Footer />
    </>
  )
}
