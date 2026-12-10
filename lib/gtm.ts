declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[]
  }
}

export function pushDataLayerEvent(event: string, data: Record<string, unknown> = {}) {
  if (typeof window === 'undefined') return
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({ event, ...data })
}

// Unikátní ID poptávky, které jde do ERP i do GA4 (dataLayer) a páruje je.
// Formát PK-<čas v base36>-<4 náhodné znaky>, např. PK-MXG8PQ0F-5LY8.
export function newLeadId(): string {
  const abc = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'
  const rnd = new Uint8Array(4)
  crypto.getRandomValues(rnd)
  return `PK-${Date.now().toString(36).toUpperCase()}-${Array.from(rnd, (b) => abc[b % 36]).join('')}`
}
