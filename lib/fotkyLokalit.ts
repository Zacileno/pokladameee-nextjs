// Fotky podlah pro vějíř s cedulí na stránkách /lokality (kraje a města).
// Každá stránka dostane podle své adresy jinou čtveřici, ale pořád stejnou
// (stránka i náhled pro sdílení ukazují totéž).

const CDN = 'https://cdn.sanity.io/images/8cvsenqb/production/'

export const FOTKY_LOKALIT = [
  '4d875634e7a7b950563238e844cb6623e4bbc82a-2000x1500.jpg', // Stanislavice obývák
  '63524d0a61560aff8617c3ecd53aa25dbb849fdc-2000x1500.jpg', // Štáblovice po
  'fde870bd40794f73f8a532a8ad29ceb69d7093d5-1500x2000.jpg', // Stanislavice po
  '706ce44fcf63621ac7d8596c7cd100f88b047adf-3024x4032.jpg', // realizace, vinyl
  '8f969172fe028ebea9dd69e99901ffe35e86533d-5712x4284.jpg', // realizace, pokoj s oknem
  'f8f1220e08455e64c09b07ef3937dfbf9dc24d19-4284x5712.jpg', // realizace, vinyl v prostoru
  '1bcd89236c28bf04f39324688a44e01087457c74-1536x1024.webp', // dřevěná podlaha, chodba
  '22ad582e01a613a73ccc5dd14193fe83fa3f5601-1536x1024.webp', // vinylová podlaha, podkroví
  'b51fe7bb57e1bf83d1e2f7523230511f3633792c-1536x1024.webp', // podlaha, pokoj
  'f4dc0af222bd50e4721fbce993a7f2acb56bd3db-5712x4284.webp', // podlaha, pokoj s oknem
  'cf74fe43317a68e2023217f7ef1dee05c2d04805-5712x3213.webp', // koberec
  'd0b622bd1c3ec53b591663bdd360d9b64e944cb8-1672x941.webp', // vzorky PVC a vinylu
]

// Jednoduchý hash textu → číslo (FNV-1a)
function hash(text: string): number {
  let h = 2166136261
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

// Vybere `pocet` různých fotek pro danou adresu (např. /lokality/zlinsky-kraj/zlin).
// sirka/vyska = ořez na CDN; jpg kvůli náhledům pro sdílení (satori neumí webp).
export function fotkyProLokalitu(klic: string, pocet = 4, sirka = 400, vyska = 533): string[] {
  const zbyva = [...FOTKY_LOKALIT]
  let seme = hash(klic)
  const vybrane: string[] = []
  for (let i = 0; i < pocet && zbyva.length; i++) {
    seme = Math.imul(seme ^ (seme >>> 15), 2246822507) >>> 0
    const [soubor] = zbyva.splice(seme % zbyva.length, 1)
    vybrane.push(`${CDN}${soubor}?w=${sirka}&h=${vyska}&fit=crop&fm=jpg&q=75`)
  }
  return vybrane
}
