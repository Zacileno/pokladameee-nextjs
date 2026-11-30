import { ImageResponse } from 'next/og'
import { fotkyProLokalitu } from './fotkyLokalit'

// Náhledový obrázek pro sdílení stránek /lokality: vějíř fotek podlah s cedulí
// (jako CeduleVejir na začátku stránky), vlevo logo a nadpis stránky.

export const NAHLED_VELIKOST = { width: 1200, height: 630 }

const WEB = 'https://www.pokladameee.cz'
const MODRA = '#154C86'
const ORANZOVA = '#FF8800'

// Barlow ze stejného Google Fonts jako web; jen znaky, které obrázek opravdu použije.
async function nactiFont(vaha: number, text: string): Promise<ArrayBuffer> {
  const css = await (
    await fetch(`https://fonts.googleapis.com/css2?family=Barlow:wght@${vaha}&text=${encodeURIComponent(text)}`)
  ).text()
  const src = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1]
  if (!src) throw new Error('Font Barlow se nepodařilo načíst')
  return (await fetch(src)).arrayBuffer()
}

// Vějíř fotek vpravo — stejné rozložení jako CeduleVejir na stránce (globals.css .vejir-*)
const KARTY = [
  { left: 668, top: 128, rotace: -16 },
  { left: 748, top: 84, rotace: -5 },
  { left: 836, top: 84, rotace: 6 },
  { left: 914, top: 128, rotace: 17 },
]

// klic = adresa stránky (/lokality/…), podle ní se vyberou stejné fotky jako na stránce
export async function nahledLokality(cedule: string, nadpis: string, klic: string) {
  const fotky = fotkyProLokalitu(klic, 4, 400, 533)

  const podnadpis = 'Vinylové, PVC, kobercové i dřevěné podlahy'
  const odznak = ['Zaměření', 'zdarma!', 'do 48 hodin']
  const vsechenText = ['Pokládámeee podlahy –', nadpis, cedule.toUpperCase(), podnadpis, ...odznak].join('')
  const [cerna, tucna] = await Promise.all([nactiFont(900, vsechenText), nactiFont(600, vsechenText)])

  // „Olomoucký kraj“ → OLOMOUCKÝ / KRAJ, aby se cedule vešla; dlouhá města se zalomí sama
  const radkyCedule = cedule.endsWith(' kraj') ? [cedule.slice(0, -5), 'kraj'] : [cedule]
  const png = await new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', position: 'relative', background: '#FFFFFF', fontFamily: 'Barlow' }}>
        {/* levá část: logo, nadpis, podnadpis */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 0 20px 72px', width: 640 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${WEB}/assets/logo/logo-zakladni.svg`} width={347} height={60} alt="" />
          <div style={{ display: 'flex', flexDirection: 'column', marginTop: 48, fontSize: 58, fontWeight: 900, lineHeight: 1.08, color: '#000000' }}>
            {/* satori zahazuje mezery na okrajích kusů textu — mezera je proto okraj bloku */}
            <div style={{ display: 'flex' }}>
              <div style={{ display: 'flex' }}>Pokládám</div>
              <div style={{ display: 'flex', color: ORANZOVA }}>eee</div>
              <div style={{ display: 'flex', marginLeft: 16 }}>podlahy</div>
            </div>
            <div style={{ display: 'flex', fontSize: nadpis.length > 14 ? 50 : 58 }}>{`– ${nadpis}`}</div>
          </div>
          <div style={{ display: 'flex', marginTop: 28, fontSize: 28, fontWeight: 600, color: '#3D3D3A' }}>{podnadpis}</div>
        </div>

        {/* vějíř čtyř fotek podlah */}
        {KARTY.map((k, i) => (
          <div key={i} style={{
            position: 'absolute', left: k.left, top: k.top, width: 210, height: 280, display: 'flex',
            border: '6px solid #FFFFFF', borderRadius: 18, overflow: 'hidden', background: '#EFEFED',
            boxShadow: '0 12px 30px rgba(0,0,0,0.18)', transform: `rotate(${k.rotace}deg)`,
          }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={fotky[i]} alt="" width={198} height={268} style={{ objectFit: 'cover' }} />
          </div>
        ))}

        {/* cedule přes fotky; dlouhé názvy se zalomí na 2 řádky, aby se vešly */}
        <div style={{ position: 'absolute', left: 640, width: 560, top: 400, display: 'flex', justifyContent: 'center' }}>
          <div style={{
            display: 'flex', background: MODRA, color: '#FFFFFF', border: '5px solid #FFFFFF', borderRadius: 12,
            boxShadow: `0 0 0 3px ${MODRA}`, padding: '12px 26px', fontSize: Math.max(...radkyCedule.map((r) => r.length)) > 11 ? 30 : 36, fontWeight: 900, lineHeight: 1.1,
            flexDirection: 'column', alignItems: 'center', textAlign: 'center', transform: 'rotate(-4deg)', maxWidth: 460,
          }}>
            {radkyCedule.map((r) => <div key={r} style={{ display: 'flex' }}>{r.toUpperCase()}</div>)}
          </div>
        </div>

        {/* oranžový odznak vpravo nahoře */}
        <div style={{
          position: 'absolute', left: 1040, top: 36, width: 140, height: 140, borderRadius: 70, background: ORANZOVA,
          color: '#FFFFFF', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          transform: 'rotate(10deg)',
        }}>
          <div style={{ display: 'flex', fontSize: 21, fontWeight: 900, lineHeight: 1.05 }}>{odznak[0]}</div>
          <div style={{ display: 'flex', fontSize: 21, fontWeight: 900, lineHeight: 1.05 }}>{odznak[1]}</div>
          <div style={{ display: 'flex', marginTop: 8, background: '#FFFFFF', color: ORANZOVA, fontSize: 14, fontWeight: 600, borderRadius: 999, padding: '3px 12px' }}>{odznak[2]}</div>
        </div>

        {/* oranžový pruh dole přes celou šířku */}
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 12, background: ORANZOVA, display: 'flex' }} />
      </div>
    ),
    {
      ...NAHLED_VELIKOST,
      fonts: [
        { name: 'Barlow', data: cerna, weight: 900, style: 'normal' },
        { name: 'Barlow', data: tucna, weight: 600, style: 'normal' },
      ],
    },
  ).arrayBuffer()

  // PNG s fotkou má ~300 kB — WhatsApp velké obrázky nezobrazí, proto převod na JPG
  // (sharp je součástí instalace Next.js). Když převod selže, vrátí se PNG.
  try {
    const sharp = (await import('sharp')).default
    const jpg = await sharp(Buffer.from(png)).jpeg({ quality: 84, mozjpeg: true }).toBuffer()
    return new Response(new Uint8Array(jpg), { headers: { 'Content-Type': 'image/jpeg' } })
  } catch {
    return new Response(png, { headers: { 'Content-Type': 'image/png' } })
  }
}