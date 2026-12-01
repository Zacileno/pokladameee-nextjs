import { KRAJE } from './lokality'

// Recenze pro piny na mapě /lokality (jako na zaluzieee.cz/lokality) a pro lištu
// s hodnocením na stránkách krajů a měst.
// Klíč = slug města z lib/lokality.ts. Piny na mapě jsou jen u krajských měst:
// pokladka-podlah-ostrava, pokladka-podlah-zlin, pokladka-podlah-olomouc.
// Stránka kraje ukazuje recenze svého krajského města; stránka města své vlastní,
// a když je nemá, recenze krajského města.
//
// Příklad:
// 'pokladka-podlah-ostrava': { hodnoceni: 4.9, pocet: '120+', odkaz: 'https://www.google.com/maps/place/…' },

export type RecenzePinu = {
  hodnoceni: number // např. 4.9
  pocet: string // např. '120+'
  odkaz: string // Google / Firmy.cz s recenzemi
}

export const RECENZE_PINU: Partial<Record<string, RecenzePinu>> = {}

// Jen na testovacím webu (dev na Vercelu), dokud nemáme skutečné odkazy:
// ukázková čísla, aby šel vidět vzhled. Na ostrém webu se nikdy neukážou.
const UKAZKA: RecenzePinu | undefined = process.env.VERCEL_ENV === 'preview'
  ? { hodnoceni: 4.9, pocet: '50+', odkaz: 'https://www.google.com/search?q=pok%C3%A1d%C3%A1meee' }
  : undefined

export const recenzeMesta = (slug: string): RecenzePinu | undefined => RECENZE_PINU[slug] ?? UKAZKA

const krajskeMesto = (krajSlug: string) => KRAJE.find(k => k.slug === krajSlug)?.mesta[0]?.slug

export const recenzeKraje = (krajSlug: string): RecenzePinu | undefined => {
  const mesto = krajskeMesto(krajSlug)
  return (mesto ? RECENZE_PINU[mesto] : undefined) ?? UKAZKA
}

export const recenzeMestaNeboKraje = (krajSlug: string, mestoSlug: string): RecenzePinu | undefined =>
  RECENZE_PINU[mestoSlug] ?? recenzeKraje(krajSlug)
