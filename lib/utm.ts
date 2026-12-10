// UTM parametry a ID kliknutí z reklam. Při příchodu z odkazu je uložíme do cookies
// na 14 dní (stejně jako GTM skript na Žaluzieee a Malujemeee), ať je formulář pošle,
// i když člověk mezitím proklikne jinou stránku.
const POLE = {
  utm_source: 'utm_source_saved',
  utm_medium: 'utm_medium_saved',
  utm_campaign: 'utm_campaign_saved',
  utm_content: 'utm_content_saved',
  gclid: 'gc_saved',
  fbclid: 'fc_saved',
} as const

export type Utm = Partial<Record<keyof typeof POLE, string>>

const DNI = 14

function setCookie(name: string, value: string, days: number) {
  const exp = new Date(Date.now() + days * 86400000).toUTCString()
  document.cookie = `${name}=${encodeURIComponent(value)};expires=${exp};path=/;SameSite=Lax`
}

function getCookie(name: string): string | undefined {
  const hit = document.cookie.split('; ').find((c) => c.startsWith(name + '='))
  if (!hit) return undefined
  try {
    return decodeURIComponent(hit.slice(name.length + 1))
  } catch {
    return undefined
  }
}

export function ulozUtmZUrl() {
  if (typeof window === 'undefined') return
  const params = new URLSearchParams(window.location.search)
  for (const [param, cookie] of Object.entries(POLE)) {
    const v = params.get(param)
    if (v) setCookie(cookie, v.slice(0, 255), DNI)
  }
  // Nová návštěva s UTM bez utm_content (např. z Googlu) nesmí nést starou kreativu z Mety.
  if (params.get('utm_source') && !params.get('utm_content')) setCookie(POLE.utm_content, '', -1)
}

export function nactiUtm(): Utm {
  if (typeof window === 'undefined') return {}
  const out: Utm = {}
  for (const [param, cookie] of Object.entries(POLE) as [keyof typeof POLE, string][]) {
    const v = getCookie(cookie)
    if (v) out[param] = v
  }
  return out
}
