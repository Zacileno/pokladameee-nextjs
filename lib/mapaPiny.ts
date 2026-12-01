// Recenze k pinům na mapě /lokality (jako na zaluzieee.cz/lokality).
// Piny jsou jen u krajských měst: pokladka-podlah-ostrava, pokladka-podlah-zlin, pokladka-podlah-olomouc.
// Dokud město nemá recenze, bublina u pinu ukáže jen název (jako na Žaluzieee bez prokliku na město).
//
// Příklad:
// 'pokladka-podlah-ostrava': { hodnoceni: 4.9, pocet: '120+', odkaz: 'https://www.google.com/maps/place/…' },

export type RecenzePinu = {
  hodnoceni: number // např. 4.9
  pocet: string // např. '120+'
  odkaz: string // Google / Firmy.cz s recenzemi
}

export const RECENZE_PINU: Partial<Record<string, RecenzePinu>> = {}
