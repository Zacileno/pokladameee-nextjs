'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { akce20Bezi } from '@/lib/akce20'

const ZPOZDENI_MS = 3000
const KLIC_ZAVRENO = 'akce20-popup-zavreno'

// Vyskakovací banner akce 20 % na homepage — objeví se po 3 s, po zavření se v rámci
// návštěvy (session) už neukáže a po konci akce zmizí úplně. Tlačítko je přímo v grafice.
export default function Akce20Popup() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!akce20Bezi()) return
    try {
      if (sessionStorage.getItem(KLIC_ZAVRENO)) return
    } catch {}
    const t = setTimeout(() => setOpen(true), ZPOZDENI_MS)
    return () => clearTimeout(t)
  }, [])

  const zavrit = () => {
    setOpen(false)
    try { sessionStorage.setItem(KLIC_ZAVRENO, '1') } catch {}
  }

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') zavrit() }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  if (!open) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Akce: sleva 20 % na podlahové krytiny"
      onClick={zavrit}
      style={{ position: 'fixed', inset: 0, zIndex: 300, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{ position: 'relative', width: '100%', maxWidth: 'min(520px, calc(100dvh - 32px))', borderRadius: 16, overflow: 'hidden', boxShadow: '0 24px 64px rgba(0,0,0,0.35)' }}
      >
        <Link href="/akce-20" onClick={zavrit} style={{ display: 'block' }}>
          <Image
            src="/assets/akce-20-popup.jpg"
            alt="Objednejteee novou podlahu ještě do Vánoc se slevou 20 %. Objednat zaměření"
            width={1080}
            height={1080}
            unoptimized
            priority
            style={{ display: 'block', width: '100%', height: 'auto' }}
          />
        </Link>
        <button
          type="button"
          aria-label="Zavřít"
          onClick={zavrit}
          style={{ position: 'absolute', top: 12, right: 12, width: 40, height: 40, borderRadius: '50%', background: 'white', color: 'var(--blue)', fontSize: 28, lineHeight: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 12px rgba(0,0,0,0.3)' }}
        >
          ×
        </button>
      </div>
    </div>
  )
}
