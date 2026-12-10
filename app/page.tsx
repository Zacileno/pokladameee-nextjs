import {
  client,
  HERO_SEKCE_QUERY, HERO_IKONKY_QUERY,
  SLUZBY_SEKCE_QUERY, JAK_TO_FUNGUJE_QUERY,
  PROC_NAS_VYBRAT_QUERY, RODINA_ZNACEK_QUERY,
  OBECNE_NASTAVENI_QUERY, KONTAKT_SEKCE_QUERY,
} from '../lib/sanity'
import Header from './components/Header'
import HeroSection from './components/HeroSection'
import VyhodySekce from './components/VyhodySekce'
import SluzbySekce from './components/SluzbySekce'
import JakToFunguje from './components/JakToFunguje'
import GalerieSekce from './components/GalerieSekce'
import RemeselnikSekce from './components/RemeselnikSekce'
import VyhodyBadge from './components/VyhodyBadge'
import MapaSekce from './components/MapaSekce'
import ReferenceSekce from './components/ReferenceSekce'
import RealizaceGalerie from './components/RealizaceGalerie'
import KontaktSekce from './components/KontaktSekce'
import Footer from './components/Footer'
import { FOTOGALERIE } from '../lib/realizace'
import BlackFridayPopup from './components/BlackFridayPopup'
import Akce20Popup from './components/Akce20Popup'
import VideaSekce from './components/VideaSekce'
import { SHORTS_JAK_PRACUJEME } from '../lib/videa'

export const revalidate = 0

export default async function Home() {
  let heroSekce: any = null
  let heroIkonkyData: any = null
  let sluzbySekce: any = null
  let jakToFungujeData: any = null
  let procNasVybratData: any = null
  let rodinaZnacekData: any = null
  let obecneNastaveni: any = null
  let kontaktSekce: any = null

  try {
    ;[heroSekce, heroIkonkyData, sluzbySekce, jakToFungujeData, procNasVybratData, rodinaZnacekData, obecneNastaveni, kontaktSekce] = await Promise.all([
      client.fetch(HERO_SEKCE_QUERY),
      client.fetch(HERO_IKONKY_QUERY),
      client.fetch(SLUZBY_SEKCE_QUERY),
      client.fetch(JAK_TO_FUNGUJE_QUERY),
      client.fetch(PROC_NAS_VYBRAT_QUERY),
      client.fetch(RODINA_ZNACEK_QUERY),
      client.fetch(OBECNE_NASTAVENI_QUERY),
      client.fetch(KONTAKT_SEKCE_QUERY),
    ])
  } catch {}

  return (
    <>
      <Header />
      <main>
        <HeroSection heroFotkaUrl={heroSekce?.heroFotka?.asset?.url} />
        <VyhodySekce ikonky={heroIkonkyData?.ikonky} />
        <SluzbySekce data={sluzbySekce} />
        <JakToFunguje data={jakToFungujeData} />
        <VideaSekce
          typ="uvodVidea"
          videa={SHORTS_JAK_PRACUJEME}
          nadpis={<>Podívejte se, jak pracujem<span>eee</span></>}
          podnadpis="Krátká videa přímo z našich realizací."
        />
        {/* <GalerieSekce /> */}
        <VyhodyBadge data={procNasVybratData} />
        <MapaSekce />
        <ReferenceSekce />
        <RealizaceGalerie
          id="fotogalerie"
          fotky={FOTOGALERIE}
          nadpis={<>Fotogaleri<span>eee</span> našich realizací</>}
          podnadpis="Vinyl, PVC, koberce i dřevo — hotové podlahy u našich zákazníků."
          velka
        />
        <KontaktSekce kontakt={kontaktSekce} />
        <RemeselnikSekce data={rodinaZnacekData} />
      </main>
      <Footer nastaveni={obecneNastaveni} />
      <BlackFridayPopup />
      <Akce20Popup />
    </>
  )
}
