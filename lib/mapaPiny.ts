// Recenze k pinům na mapě /lokality (jako na zaluzieee.cz/lokality).
// Klíč = slug města z lib/lokality.ts (např. 'pokladka-podlah-ostrava').
// Dokud město nemá recenze, bublina u pinu ukáže jen název a odkaz na stránku města.
//
// Příklad:
// 'pokladka-podlah-ostrava': { hodnoceni: 4.9, pocet: '120+', odkaz: 'https://www.google.com/maps/place/…' },

export type RecenzePinu = {
  hodnoceni: number // např. 4.9
  pocet: string // např. '120+'
  odkaz: string // Google / Firmy.cz s recenzemi
}

export const RECENZE_PINU: Partial<Record<string, RecenzePinu>> = {}
