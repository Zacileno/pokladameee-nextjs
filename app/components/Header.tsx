'use client'
import Tlacitko from '@/app/components/Tlacitko'
import { useState, useEffect } from 'react'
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

const SLUZBY_LINKS: [string, string][] = [
  ['/sluzby/vinylova-podlaha', 'Vinylové podlahy'],
  ['/sluzby/pvc-podlaha', 'PVC podlahy'],
  ['/sluzby/drevena-podlaha', 'Dřevěné podlahy'],
  ['/sluzby/koberce', 'Koberce'],
]

const CO_POKLADAME_LINKS: [string, string][] = [
  ['/pro-koho-pokladame#byty', 'Byty'],
  ['/pro-koho-pokladame#domy', 'Rodinné domy'],
  ['/pro-koho-pokladame#firmy', 'Firmy a kanceláře'],
  ['/pro-koho-pokladame#druzstva', 'Bytová družstva a SVJ'],
]

// položky s vysouvací nabídkou — na počítači při najetí myší, na mobilu po kliknutí
const ROZBALOVACI: { href: string; label: React.ReactNode; vse: string; links: [string, string][] }[] = [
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
        <div className="hlavicka-lista">
          <nav className="hlavicka-hlavni">
            {ROZBALOVACI.map(m => (
              <div
                key={m.href}
                style={{ position: 'relative' }}
                onMouseEnter={() => setOtevreno(m.href)}
                onMouseLeave={() => setOtevreno(null)}
              >
                <a href={m.href} className={aktivni(m.href) ? 'aktivni' : ''} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  {m.label} <span style={{ fontSize: 12, transform: otevreno === m.href ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s', display: 'inline-block' }}>▾</span>
                </a>
                {otevreno === m.href && (
                  <div style={{ position: 'absolute', top: '100%', left: 0, paddingTop: 12, minWidth: 220 }}>
                    <div style={{ background: 'white', borderRadius: 10, boxShadow: '0 12px 32px rgba(0,0,0,0.18)', padding: 8, display: 'flex', flexDirection: 'column' }}>
                      {m.links.map(([href, label]) => (
                        <a key={href} href={href} onClick={() => setOtevreno(null)} style={{ color: 'var(--gray-700)', fontWeight: 600, fontSize: 14.5, padding: '10px 14px', borderRadius: 6, whiteSpace: 'nowrap', transition: 'background 0.15s, color 0.15s' }}
                          onMouseEnter={e => { e.currentTarget.style.background = 'var(--gray-50)'; e.currentTarget.style.color = 'var(--orange)' }}
                          onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--gray-700)' }}>
                          {label}
                        </a>
                      ))}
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
                  {m.links.map(([href, label]) => (
                    <a key={href} href={href} onClick={() => setMenuOpen(false)} style={{ color: 'rgba(255,255,255,0.85)', fontWeight: 600, fontSize: 16 }}>{label}</a>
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
