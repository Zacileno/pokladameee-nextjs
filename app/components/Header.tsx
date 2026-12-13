'use client'
import Tlacitko from '@/app/components/Tlacitko'
import { useState, useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import Image from 'next/image'
import { TOP_BAR_VYSKA, zobrazitTopBar } from '@/lib/black-friday'
import { useBfKonec } from './BfKonec'

// oranžové sluchátko u telefonního čísla (dřív fotka Adama)
const TelefonIkona = () => (
  <svg width={24} height={24} viewBox="0 0 24 24" aria-hidden="true" style={{ flexShrink: 0 }}>
    <path fill="var(--orange)" d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2z" />
  </svg>
)

// náhledové fotky v rozbalovacím menu (Sanity CDN, oříznuté na 184×136)
const nahled = (soubor: string) => `https://cdn.sanity.io/images/8cvsenqb/production/${soubor}?w=184&h=136&fit=crop&auto=format`

type MenuPolozka = { href: string; label: string; claim: string; foto: string; stitek?: string; podlinky?: [string, string][] }

const SLUZBY_LINKS: MenuPolozka[] = [
  { href: '/sluzby/vinylova-podlaha', label: 'Vinylové podlahy', claim: 'Odolné a voděodolné. Dodáme i položíme.', foto: nahled('22ad582e01a613a73ccc5dd14193fe83fa3f5601-1536x1024.webp'), stitek: 'Nejoblíbenější',
    podlinky: [['/sluzby/vinylova-podlaha/click', 'Zámkový (click)'], ['/sluzby/vinylova-podlaha/lepena', 'Lepený']] },
  { href: '/sluzby/pvc-podlaha', label: 'PVC podlahy', claim: 'Praktické a cenově dostupné. Pokládka v ceně.', foto: nahled('b51fe7bb57e1bf83d1e2f7523230511f3633792c-1536x1024.webp') },
  { href: '/sluzby/drevena-podlaha', label: 'Dřevěné podlahy', claim: 'Přírodní a nadčasové. Od výběru po pokládku.', foto: nahled('1bcd89236c28bf04f39324688a44e01087457c74-1536x1024.webp') },
  { href: '/sluzby/koberce', label: 'Koberce', claim: 'Teplo a ticho v každé místnosti. Položíme.', foto: nahled('cf74fe43317a68e2023217f7ef1dee05c2d04805-5712x3213.webp') },
]

const CO_POKLADAME_LINKS: MenuPolozka[] = [
  { href: '/pro-koho-pokladame#byty', label: 'Byty', claim: 'Rychle a čistě, často za jeden den', foto: nahled('8f969172fe028ebea9dd69e99901ffe35e86533d-5712x4284.jpg') },
  { href: '/pro-koho-pokladame#domy', label: 'Rodinné domy', claim: 'Patro i celý dům', foto: nahled('fde870bd40794f73f8a532a8ad29ceb69d7093d5-1500x2000.jpg') },
  { href: '/pro-koho-pokladame#firmy', label: 'Firmy a kanceláře', claim: 'Minimální přerušení provozu', foto: nahled('f8f1220e08455e64c09b07ef3937dfbf9dc24d19-4284x5712.jpg') },
  { href: '/pro-koho-pokladame#druzstva', label: 'Bytová družstva a SVJ', claim: 'Kompletně a v termínu', foto: '/realizace/koberec-koprivnice-schody.jpg' },
]

// položky s vysouvací nabídkou — na počítači při najetí myší (panel s kartami jako Malujemeee/Žaluzieee), na mobilu po kliknutí
const ROZBALOVACI: { href: string; label: React.ReactNode; vse: string; links: MenuPolozka[] }[] = [
  { href: '/sluzby', label: <span>Co pokládám<span style={{ color: 'var(--orange)' }}>eee</span></span>, vse: 'Všechny typy podlah', links: SLUZBY_LINKS },
  { href: '/pro-koho-pokladame', label: <span>Pro koho pokládám<span style={{ color: 'var(--orange)' }}>eee</span></span>, vse: 'Pro koho pokládámeee — přehled', links: CO_POKLADAME_LINKS },
]

// hlavní menu (velký pruh) a vedlejší odkazy (malé, vpravo nahoře)
const HLAVNI_LINKS: [string, string][] = [
  ['/inspirace', 'Inspirace'],
  ['/#kontakt', 'Kontakt'],
]

const VEDLEJSI_LINKS: [string, string][] = [
  ['/o-nas', 'O nás'],
  ['/prubeh-realizace', 'Jak to funguje'],
  ['/#reference', 'Reference'],
  ['/lokality', 'Lokality'],
  ['/caste-dotazy', 'Časté dotazy'],
  ['/kariera', 'Kariéra'],
  ['/blog', 'Blog'],
]

export default function Header({ opaque }: { opaque?: boolean }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [otevreno, setOtevreno] = useState<string | null>(null)
  // menu se zavírá se zpožděním — mezi položkou a panelem je kus lišty, přes který musí myš přejet
  const zavritCasovac = useRef<ReturnType<typeof setTimeout> | null>(null)
  const otevritMenu = (href: string) => { if (zavritCasovac.current) clearTimeout(zavritCasovac.current); setOtevreno(href) }
  const zavritMenu = () => { if (zavritCasovac.current) clearTimeout(zavritCasovac.current); zavritCasovac.current = setTimeout(() => setOtevreno(null), 300) }
  const [mobilOtevreno, setMobilOtevreno] = useState<string | null>(null)
  const pathname = usePathname()
  // Nad hlavičkou je TopBar — dokud je vidět, Header sedí pod ním, po odscrollování vyjede nahoru
  const bfKonec = useBfKonec()
  const topBarVyska = zobrazitTopBar(pathname, bfKonec.konec, bfKonec.zacatek) ? TOP_BAR_VYSKA : 0
  const [top, setTop] = useState(topBarVyska)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
      setTop(Math.max(0, topBarVyska - window.scrollY))
    }
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [topBarVyska])

  // podstránky (/sluzby, /blog…) podtrhneme, odkazy na kotvy na homepage ne
  const aktivni = (href: string) => !href.includes('#') && !!pathname?.startsWith(href)

  return (
    <header className={scrolled ? 'hlavicka-odscrollovana' : ''} style={{
      position: 'fixed', top, left: 0, right: 0, zIndex: 100,
      background: (scrolled || opaque) ? 'rgba(21,76,134,0.97)' : 'transparent',
      backdropFilter: (scrolled || opaque) ? 'blur(12px)' : 'none',
      transition: 'background 0.3s',
      borderBottom: scrolled ? '1px solid rgba(255,255,255,0.1)' : 'none',
    }}>
      {/* 1. řádek — logo a vedlejší odkazy vpravo (podle Žaluzieee) */}
      <div className="container hlavicka-radek">
        <a href="/" className="header-logo">
          <Image
            src="/assets/logo/logo-inverzni-modre.svg"
            alt="pokládámeee.cz"
            width={220}
            height={38}
            style={{ height: 38, width: 'auto' }}
            priority
          />
        </a>
        <nav className="desk-nav hlavicka-vedlejsi">
          {VEDLEJSI_LINKS.map(([href, label]) => (
            <a key={href} href={href} className={aktivni(href) ? 'aktivni' : ''}>{label}</a>
          ))}
        </nav>
        <button onClick={() => setMenuOpen(!menuOpen)} className="hamburger"
          style={{ display: 'none', background: 'none', border: 'none', color: 'white', fontSize: 24, cursor: 'pointer' }}>
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* 2. řádek — hlavní menu v zaobleném pruhu, vpravo tlačítko a telefon */}
      <div className="container desk-nav">
        <div className="hlavicka-lista" style={{ position: 'relative' }}>
          <nav className="hlavicka-hlavni">
            {ROZBALOVACI.map(m => (
              <div
                key={m.href}
                onMouseEnter={() => otevritMenu(m.href)}
                onMouseLeave={zavritMenu}
              >
                <a href={m.href} className={aktivni(m.href) ? 'aktivni' : ''} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  {m.label} <span style={{ fontSize: 12, transform: otevreno === m.href ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s', display: 'inline-block' }}>▾</span>
                </a>
                {otevreno === m.href && (
                  // panel přes celou šířku lišty; horní padding je „můstek“, aby se menu při přejetí myší nezavřelo
                  <div className="mega-menu">
                    <div className="mega-menu-panel">
                      <div className="mega-menu-karty">
                        {m.links.map(p => {
                          const karta = (
                            <a key={p.href} href={p.href} onClick={() => setOtevreno(null)} className="mega-menu-karta">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img src={p.foto} alt="" width={92} height={68} loading="lazy" />
                              <span>
                                {p.stitek && <em>{p.stitek}</em>}
                                <strong>{p.label}</strong>
                                <small>{p.claim}</small>
                              </span>
                            </a>
                          )
                          if (!p.podlinky) return karta
                          // podstránky (např. typy vinylu) jako malé odkazy pod kartou — odkaz nejde vnořit do karty
                          return (
                            <div key={p.href} className="mega-menu-skupina">
                              {karta}
                              <div className="mega-menu-podlinky">
                                {p.podlinky.map(([href, label]) => (
                                  <a key={href} href={href} onClick={() => setOtevreno(null)}>{label}</a>
                                ))}
                              </div>
                            </div>
                          )
                        })}
                      </div>
                      <div className="mega-menu-pata">
                        <a href={m.href} onClick={() => setOtevreno(null)}>{m.vse} →</a>
                        <span>Zaměření zdarma · Dodání <b>+</b> pokládka · Odvoz staré podlahy</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
            {HLAVNI_LINKS.map(([href, label]) => (
              <a key={href} href={href} className={aktivni(href) ? 'aktivni' : ''}>{label}</a>
            ))}
          </nav>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <a href="/#kontakt" className="btn-primary" style={{ padding: '9px 20px', fontSize: 15 }}><Tlacitko klic="hlavicka" fallback="Chci podlahu" /></a>
            <a href="tel:+420790388487" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: 'white', fontWeight: 800, fontSize: 16, whiteSpace: 'nowrap' }}>
              <TelefonIkona />
              +420 790 388 487
            </a>
          </div>
        </div>
      </div>
      {menuOpen && (
        <div style={{ background: 'rgba(21,76,134,0.98)', borderTop: '1px solid rgba(255,255,255,0.1)', padding: '24px', display: 'flex', flexDirection: 'column', gap: 20 }}>
          {ROZBALOVACI.map(m => (
            <div key={m.href}>
              <button onClick={() => setMobilOtevreno(mobilOtevreno === m.href ? null : m.href)}
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', background: 'none', border: 'none', color: 'white', fontWeight: 600, fontSize: 18, fontFamily: 'inherit', cursor: 'pointer', padding: 0 }}>
                {m.label}
                <span style={{ fontSize: 14, transform: mobilOtevreno === m.href ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}>▾</span>
              </button>
              {mobilOtevreno === m.href && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 16, paddingLeft: 16 }}>
                  <a href={m.href} onClick={() => setMenuOpen(false)} style={{ color: 'rgba(255,255,255,0.85)', fontWeight: 600, fontSize: 16 }}>{m.vse}</a>
                  {m.links.map(p => (
                    <div key={p.href} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                      <a href={p.href} onClick={() => setMenuOpen(false)} className="mega-menu-mobil">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={p.foto} alt="" width={64} height={48} loading="lazy" />
                        {p.label}
                      </a>
                      {p.podlinky?.map(([href, label]) => (
                        <a key={href} href={href} onClick={() => setMenuOpen(false)} className="mega-menu-mobil-podlinka">{label}</a>
                      ))}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
          {[['/o-nas', 'O nás'], ['/inspirace', 'Inspirace'], ['/prubeh-realizace', 'Jak to funguje'], ['/#reference', 'Reference'], ['/lokality', 'Lokality'], ['/caste-dotazy', 'Časté dotazy'], ['/#kontakt', 'Kontakt'], ['/kariera', 'Kariéra'], ['/blog', 'Blog']].map(([href, label]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)} style={{ color: 'white', fontWeight: 600, fontSize: 18 }}>{label}</a>
          ))}
          <a href="/#kontakt" className="btn-primary" onClick={() => setMenuOpen(false)} style={{ textAlign: 'center', justifyContent: 'center' }}><Tlacitko klic="hlavicka" fallback="Chci podlahu" /></a>
          <a href="tel:+420790388487" onClick={() => setMenuOpen(false)} style={{ display: 'inline-flex', alignItems: 'center', gap: 10, color: 'white', fontWeight: 700, fontSize: 18 }}>
            <TelefonIkona />
            +420 790 388 487
          </a>
        </div>
      )}
      <style>{`@media(max-width:768px){.desk-nav{display:none!important}.hamburger{display:block!important}}`}</style>
    </header>
  )
}
