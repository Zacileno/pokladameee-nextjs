import { fotkyProLokalitu } from '@/lib/fotkyLokalit'

// Vějíř čtyř fotek podlah, přes ně modrá cedule s názvem kraje / města a oranžový odznak
// (styly .vejir-* v globals.css). Fotky se liší podle stránky (klic = adresa stránky).
export default function CeduleVejir({ text, klic }: { text: string; klic: string }) {
  const fotky = fotkyProLokalitu(klic)
  return (
    <div className="vejir">
      {fotky.map((src, i) => (
        <div key={src} className={`vejir-karta vejir-karta-${i + 1}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt="Podlaha položená týmem pokládámeee.cz" width={400} height={533} />
        </div>
      ))}
      <div className="vejir-cedule"><span>{text}</span></div>
      <div className="vejir-odznak">
        <span className="vejir-odznak-text">Zaměření<br />zdarma!</span>
        <span className="vejir-odznak-pill">do 48 hodin</span>
      </div>
    </div>
  )
}
