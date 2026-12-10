'use client'
import { useEffect } from 'react'
import { ulozUtmZUrl } from '@/lib/utm'

// Při načtení webu uloží UTM a gclid/fbclid z adresy do cookies (viz lib/utm.ts).
export default function UtmZachyt() {
  useEffect(() => {
    ulozUtmZUrl()
  }, [])
  return null
}
