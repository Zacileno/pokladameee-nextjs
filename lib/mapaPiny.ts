import { KRAJE } from './lokality'

// Recenze pro piny na mapě /lokality (jako na zaluzieee.cz/lokality) a pro lištu
// s hodnocením na stránkách krajů a měst.
// Klíč = slug města z lib/lokality.ts. Piny na mapě jsou jen u krajských měst:
// pokladka-podlah-ostrava, pokladka-podlah-zlin, pokladka-podlah-olomouc.
// Stránka kraje ukazuje recenze svého krajského města; stránka města své vlastní,
// a když je nemá, recenze krajského města. Bez recenzí se nic neukáže.
//
// Hodnocení a počet aktualizovat ručně podle Googlu (stejně jako v ReferenceSekce.tsx).

export type RecenzePinu = {
  hodnoceni: number // např. 4.9
  pocet: string // např. '120+'
  odkaz: string // Google / Firmy.cz s recenzemi
}

export const RECENZE_PINU: Partial<Record<string, RecenzePinu>> = {
  // Google profil „Pokládámeee - Ostrava“ — 4,6 z 5, 32 recenzí (stav 2026-12-03); recenze zatím jen v Ostravě
  'pokladka-podlah-ostrava': { hodnoceni: 4.6, pocet: '30+', odkaz: 'https://search.google.com/local/reviews?placeid=ChIJ_bPZ5ajjE0cRk82jaqb5Bnc' },
}

export const recenzeMesta = (slug: string): RecenzePinu | undefined => RECENZE_PINU[slug]

const krajskeMesto = (krajSlug: string) => KRAJE.find(k => k.slug === krajSlug)?.mesta[0]?.slug

export const recenzeKraje = (krajSlug: string): RecenzePinu | undefined => {
  const mesto = krajskeMesto(krajSlug)
  return mesto ? RECENZE_PINU[mesto] : undefined
}

export const recenzeMestaNeboKraje = (krajSlug: string, mestoSlug: string): RecenzePinu | undefined =>
  RECENZE_PINU[mestoSlug] ?? recenzeKraje(krajSlug)
