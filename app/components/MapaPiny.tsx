'use client'
import { useEffect, useRef, useState } from 'react'
import type { RecenzePinu } from '@/lib/mapaPiny'

export type Pin = {
  slug: string
  nazev: string
  adresa: string // /lokality/kraj/mesto
  x: number // pozice v % šířky mapy
  y: number // pozice v % výšky mapy
  recenze?: RecenzePinu
}

// Piny měst na mapě /lokality. Bublina se ukáže po najetí myší (počítač)
// nebo po klepnutí (telefon); klepnutí jinam ji zavře. Styly .mapa-pin* v globals.css.
export default function MapaPiny({ piny }: { piny: Pin[] }) {
  const [otevreny, setOtevreny] = useState<string | null>(null)
  const obal = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!otevreny) return
    const zavri = (e: PointerEvent) => {
      if (!obal.current?.contains(e.target as Node)) setOtevreny(null)
    }
    document.addEventListener('pointerdown', zavri)
    return () => document.removeEventListener('pointerdown', zavri)
  }, [otevreny])

  return (
    <div ref={obal} className="mapa-piny">
      {piny.map(p => (
        <div
          key={p.slug}
          className={`mapa-pin${otevreny === p.slug ? ' otevreny' : ''}${p.x > 78 ? ' vpravo' : ''}`}
          style={{ left: `${p.x}%`, top: `${p.y}%` }}
        >
          <button
            type="button"
            className="mapa-pin-bod"
            aria-label={`Pokládámeee ${p.nazev}`}
            aria-expanded={otevreny === p.slug}
            onClick={() => setOtevreny(o => (o === p.slug ? null : p.slug))}
          />
          <div className="mapa-pin-bublina" role="tooltip">
            <div className="mapa-pin-nazev">Pokládám<span>eee</span> {p.nazev}</div>
            {p.recenze && (
              <div className="mapa-pin-recenze">
                <span className="mapa-pin-hodnoceni">{p.recenze.hodnoceni.toLocaleString('cs-CZ', { minimumFractionDigits: 1 })}</span>
                <span>
                  <span className="mapa-pin-hvezdy" aria-label={`${p.recenze.hodnoceni} z 5 hvězdiček`}>★★★★★</span>
                  <a href={p.recenze.odkaz} target="_blank" rel="noopener noreferrer" className="mapa-pin-pocet">{p.recenze.pocet} recenzí</a>
                </span>
              </div>
            )}
            <a href={p.adresa} className="mapa-pin-odkaz">Pokládka podlah {p.nazev} →</a>
          </div>
        </div>
      ))}
    </div>
  )
}
