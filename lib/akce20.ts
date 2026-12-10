// Akce 20 % — odpočet běží po týdnech: do prvního termínu, pak se sám přepne na další týden.
// Záložní termíny platí, když v Sanity není vyplněný konec akce. Akce (lišta, popup) končí posledním termínem.
export const AKCE20_TERMINY = [
  '2026-12-17T00:00:00+01:00',
  '2026-12-24T00:00:00+01:00',
]

export const AKCE20_KONEC = AKCE20_TERMINY[AKCE20_TERMINY.length - 1]

// Nejbližší termín, který ještě nenastal (po konci akce poslední termín)
export const akce20OdpocetDo = () =>
  AKCE20_TERMINY.find(t => Date.now() < new Date(t).getTime()) ?? AKCE20_KONEC

export const akce20Bezi = (konec: string = AKCE20_KONEC) => Date.now() < new Date(konec).getTime()
