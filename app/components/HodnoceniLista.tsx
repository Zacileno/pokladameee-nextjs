import type { RecenzePinu } from '@/lib/mapaPiny'

// Lišta s hodnocením z Googlu pod obrázkem na stránkách krajů a měst
// (jako na zaluzieee.cz/lokality/…). Styly .hodnoceni-lista* v globals.css.
export default function HodnoceniLista({ recenze }: { recenze: RecenzePinu }) {
  const hodnoceni = recenze.hodnoceni.toLocaleString('cs-CZ', { minimumFractionDigits: 1 })
  return (
    <div className="hodnoceni-lista">
      <span className="hodnoceni-lista-google" aria-label="Google recenze">
        <span className="hodnoceni-lista-logo">
          <span style={{ color: '#4285F4' }}>G</span>
          <span style={{ color: '#EA4335' }}>o</span>
          <span style={{ color: '#FBBC05' }}>o</span>
          <span style={{ color: '#4285F4' }}>g</span>
          <span style={{ color: '#34A853' }}>l</span>
          <span style={{ color: '#EA4335' }}>e</span>
        </span>
        <span className="hodnoceni-lista-male-hvezdy">★★★★★ <span>Reviews</span></span>
      </span>
      <span className="hodnoceni-lista-skore">
        {hodnoceni} <span className="hodnoceni-lista-hvezdy" aria-label={`${hodnoceni} z 5 hvězdiček`}>★★★★★</span>
      </span>
      <a href={recenze.odkaz} target="_blank" rel="noopener noreferrer" className="hodnoceni-lista-pocet">{recenze.pocet} recenzí</a>
    </div>
  )
}
