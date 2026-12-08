import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Kariéra je přesunutá na rostemeee.cz jako u ostatních webů eee group (2026-12-08).
// /kariera -> úvod rostemeee.cz, /kariera/<slug> -> detail pozice na rostemeee.cz,
// pokud tam pozice neexistuje, tak na úvod rostemeee.cz (žádná 404).
const ROSTEMEEE = 'https://www.rostemeee.cz'
const UVOD = `${ROSTEMEEE}/`

// Staré adresy pozic, které mají na rostemeee.cz jiný slug
const PREJMENOVANE: Record<string, string> = {
  'pokladac-vinylove-podlahy-msk': 'podlahar-vinylove-podlahy-msk',
}

async function poziceExistuje(url: string): Promise<boolean> {
  try {
    const res = await fetch(url, {
      method: 'HEAD',
      redirect: 'manual',
      signal: AbortSignal.timeout(3000),
    })
    return res.status === 200
  } catch {
    return false
  }
}

export async function proxy(request: NextRequest) {
  const casti = request.nextUrl.pathname.split('/').filter(Boolean)
  const slug = casti.length === 2 ? casti[1].toLowerCase() : null

  if (!slug || !/^[a-z0-9-]+$/.test(slug)) {
    return NextResponse.redirect(UVOD, 301)
  }

  const cil = `${ROSTEMEEE}/pozice/${PREJMENOVANE[slug] ?? slug}`
  return NextResponse.redirect((await poziceExistuje(cil)) ? cil : UVOD, 301)
}

export const config = {
  matcher: ['/kariera', '/kariera/:path*'],
}
