// Konec akce 20 % — záložní datum, když v Sanity není vyplněný konec akce
export const AKCE20_KONEC = '2026-12-17T00:00:00+01:00'

export const akce20Bezi = (konec: string = AKCE20_KONEC) => Date.now() < new Date(konec).getTime()
