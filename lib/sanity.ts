import { createClient } from 'next-sanity'
import imageUrlBuilder from '@sanity/image-url'

export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || '8cvsenqb',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2024-01-01',
  useCdn: true,
})

const builder = imageUrlBuilder(client)
export const urlFor = (source: any) => builder.image(source)

export const INSPIRACE_QUERY = `*[_type == "inspirace"] | order(poradiZobrazeni asc) {
  _id, nazev, material, rozloha, lokalita,
  fotoPo { asset->{ url } },
  fotoPred { asset->{ url } }
}`

export const INSPIRACE_STRANKA_QUERY = `*[_type == "inspiraceStranka"][0] {
  heroFotka { asset->{ url } },
  heroNadpis, heroText, heroTlacitko, ikonky[] { emoji, text },
  realizaceNadpis, realizacePodnadpis, videoNadpis,
  galerieNadpis, galeriePodnadpis,
  procNadpis, procKarty[] { emoji, nadpis, text }, procTlacitko, recenzeNadpis
}`

export const AKCE_QUERY = `*[_type == "akce" && aktivni == true] | order(_createdAt desc) {
  _id, nazev, popis, platnostDo, badge
}`

export const REFERENCE_QUERY = `*[_type == "recenze" && aktivni == true] | order(_createdAt desc) {
  _id, jmeno, text, hvezdicky, datum, lokalita, odkaz,
  "fotkaUrl": fotka.asset->url
}`

export const PROJEKTY_QUERY = `*[_type == "projekt" && aktivni == true] | order(_createdAt asc) {
  _id, nazev, claim, popis, url, pocetKlientu, hodnoceni, barva, barvaBtn,
  "logoUrl": logo.asset->url,
  "fotkaUrl": fotkaRemselniku.asset->url
}`

export const HERO_SEKCE_QUERY = `*[_type == "heroSekce"][0] {
  heroFotka { asset->{ url } }
}`

export const HERO_IKONKY_QUERY = `*[_type == "heroIkonky"][0] {
  ikonky[] { emoji, title, sub }
}`

export const SLUZBY_SEKCE_QUERY = `*[_type == "sluzbySekce"][0] {
  stitek, nadpis, podnadpis, nadpisText, podnadpisText,
  sluzby[] { emoji, title, desc, detail }
}`

export const JAK_TO_FUNGUJE_QUERY = `*[_type == "jakToFunguje"][0] {
  stitek, nadpisText,
  kroky[] { title, desc }
}`

export const PROC_NAS_VYBRAT_QUERY = `*[_type == "procNasVybrat"][0] {
  stitek, nadpis, podnadpis, nadpisText, podnadpisText,
  vyhody[] { emoji, title, desc }
}`

export const RODINA_ZNACEK_QUERY = `*[_type == "rodinaZnacek"][0] {
  stitek, nadpis, podnadpis, nadpisText, podnadpisText, pocetKlientuCelkem
}`

export const OBECNE_NASTAVENI_QUERY = `*[_type == "obecneNastaveni"][0] {
  telefon, email, pracovniDoba, region, popisFooter, "postavaUrl": foto.asset->url
}`

export const MAPA_SEKCE_QUERY = `*[_type == "mapaSekce"][0] { nadpisText, podnadpisText, heroText, "kraje": *[_type == "lokalitaKraj"] { adresa, nazev } }`

export const LOKALITY_STRANKA_QUERY = `*[_type == "lokalityStranka"][0] { nadpis, realizaceNadpis }`

export const LOKALITA_KRAJ_QUERY = `*[_type == "lokalitaKraj" && adresa == $adresa][0]`

export const LOKALITA_MESTO_QUERY = `*[_type == "lokalitaMesto" && adresa == $adresa][0]`

export const LOKALITY_NAZVY_QUERY = `*[_type in ["lokalitaKraj", "lokalitaMesto"]] { adresa, nazev }`

export const KONTAKT_SEKCE_QUERY = `*[_type == "kontaktSekce"][0] {
  nadpis, nadpisText, podnadpis,
  zobrazitOsobu, jmeno, role, citat,
  "fotoUrl": foto.asset->url,
  telefon, email,
  pracovniDoba, region
}`

// pole "…Format" = formátovaný text, pole bez přípony = původní prostý text (záloha)
const PODLAHA_POLE = `
  "heroStitek": heroStitekFormat,
  "heroNadpis": coalesce(heroNadpisFormat, heroNadpis),
  "heroPodnadpis": coalesce(heroPodnadpisFormat, heroPodnadpis),
  "heroBadge": coalesce(heroBadgeFormat, heroBadge),
  "heroFotkaUrl": heroFotka.asset->url,
  istrip[] { emoji, "text": coalesce(textFormat, text) },
  "typyNadpis": coalesce(typyNadpisFormat, typyNadpis),
  "typyPodnadpis": coalesce(typyPodnadpisFormat, typyPodnadpis),
  typy[] {
    "nazev": coalesce(nazevFormat, nazev), "badge": coalesce(badgeFormat, badge), "popis": coalesce(popisFormat, popis),
    "vyhody": coalesce(vyhodyFormat[].text, vyhody), barva
  },
  "benefityNadpis": coalesce(benefityNadpisFormat, benefityNadpis),
  benefity[] { emoji, "nadpis": coalesce(nadpisFormat, nadpis), "text": coalesce(textFormat, text) },
  "krokyNadpis": coalesce(krokyNadpisFormat, krokyNadpis),
  "krokyPodnadpis": coalesce(krokyPodnadpisFormat, krokyPodnadpis),
  kroky[] { "nadpis": coalesce(nadpisFormat, nadpis), "text": coalesce(textFormat, text) },
  galerieNadpis, galeriePodnadpis, videoNadpis,
  referenceHodnoceni, referenceCitace, referenceJmeno,
  faqNadpis, faqPodnadpis,
  faq[] { "otazka": coalesce(otazkaFormat, otazka), "odpoved": coalesce(odpovedFormat, odpoved) }
`

export const VINYLOVA_PODLAHA_QUERY = `*[_type == "vinylovaPodlaha"][0] {${PODLAHA_POLE}}`

export const PVC_PODLAHA_QUERY = `*[_type == "pvcPodlaha"][0] {${PODLAHA_POLE}}`

export const KOBERCOVA_PODLAHA_QUERY = `*[_type == "kobercovaPodlaha"][0] {${PODLAHA_POLE}}`

export const DREVENA_PODLAHA_QUERY = `*[_type == "drevenaPodlaha"][0] {${PODLAHA_POLE}}`

export const BLOG_POSTS_QUERY = `*[_type == "blogPost"] | order(datumVydani desc) {
  _id, title, "slug": slug.current, kategorie, perex, datumVydani,
  "obrazekUrl": hlavniObrazek.asset->url
}`

export const BLOG_POST_QUERY = `*[_type == "blogPost" && slug.current == $slug][0] {
  _id, title, kategorie, perex, datumVydani, obsah, obsahHtml, pouzitHtmlKod,
  "obrazekUrl": hlavniObrazek.asset->url,
  seoTitle, seoDescription
}`

export const BLOG_SLUGS_QUERY = `*[_type == "blogPost"]{ "slug": slug.current }`

const POZICE_POLE = `
  _id, nazev, nadpis, "slug": slug.current, region, typ,
  "regionLabel": coalesce(regionLabelFormat, regionLabel), "typLabel": coalesce(typLabelFormat, typLabel), "perex": coalesce(perexFormat, perex),
  "naplnPrace": coalesce(naplnPraceFormat[].text, naplnPrace, []),
  "pozadujeme": coalesce(pozadujemeFormat[].text, pozadujeme, []),
  "nabizime": coalesce(nabizimeFormat[].text, nabizime, []),
  datumZverejneni
`

export const KARIERNI_POZICE_QUERY = `*[_type == "karierniPozice" && aktivni != false] | order(datumZverejneni desc) {
${POZICE_POLE}}`

export const KARIERNI_POZICE_DETAIL_QUERY = `*[_type == "karierniPozice" && slug.current == $slug && aktivni != false][0] {
${POZICE_POLE}}`

export const KARIERNI_POZICE_SLUGS_QUERY = `*[_type == "karierniPozice" && aktivni != false]{ "slug": slug.current }`

export const KARIERA_STRANKA_QUERY = `*[_type == "karieraStranka"][0]`

export const CO_POKLADAME_STRANKA_QUERY = `*[_type == "coPokladameStranka"][0]`

export const FAQ_STRANKA_QUERY = `*[_type == "faqStranka"][0]`

export const PRUBEH_REALIZACE_QUERY = `*[_type == "prubehRealizaceStranka"][0] {
  ...,
  fakta[] { ..., "nadpis": coalesce(nadpisFormat, nadpis), "text": coalesce(textFormat, text) },
  "prehledNadpis": coalesce(prehledNadpisFormat, prehledNadpis),
  "prehledText": coalesce(prehledTextFormat, prehledText),
  "dobreVedetNadpis": coalesce(dobreVedetNadpisFormat, dobreVedetNadpis),
  "pokladkaNadpis": coalesce(pokladkaNadpisFormat, pokladkaNadpis),
  "pokladkaText": coalesce(pokladkaTextFormat, pokladkaText),
  kapitoly[] { ..., "nadpis": coalesce(nadpisFormat, nadpis), bloky[] { ..., "nadpis": coalesce(nadpisFormat, nadpis) } },
  "ctaNadpis": coalesce(ctaNadpisFormat, ctaNadpis),
  "ctaText": coalesce(ctaTextFormat, ctaText),
  "ctaTlacitko": coalesce(ctaTlacitkoFormat, ctaTlacitko)
}`

export const TLACITKA_QUERY = `{
  "hlavicka": *[_type == "obecneNastaveni"][0].tlacitkoHlavicka,
  "video": *[_type == "obecneNastaveni"][0].tlacitkoVideo,
  "dekujemeZpet": *[_type == "obecneNastaveni"][0].tlacitkoDekujeme,
  "notFoundZpet": *[_type == "obecneNastaveni"][0].tlacitko404,
  "mapa": *[_type == "obecneNastaveni"][0].tlacitkoMapa,
  "lokalityZamereni": *[_type == "obecneNastaveni"][0].tlacitkoLokalityZamereni,
  "lokalityKonzultace": *[_type == "obecneNastaveni"][0].tlacitkoLokalityKonzultace,
  "oNasKonzultace": *[_type == "obecneNastaveni"][0].tlacitkoONasKonzultace,
  "oNasKariera": *[_type == "obecneNastaveni"][0].tlacitkoONasKariera,
  "oNasKarieraOdkaz": *[_type == "obecneNastaveni"][0].tlacitkoONasKarieraOdkaz,
  "hero": *[_type == "heroSekce"][0].tlacitko,
  "sluzbySekce": *[_type == "sluzbySekce"][0].tlacitko,
  "jakToFunguje": *[_type == "jakToFunguje"][0].tlacitko,
  "vyhody": *[_type == "procNasVybrat"][0].tlacitko,
  "formular": *[_type == "kontaktSekce"][0].tlacitkoFormular,
  "poptavkaVinyl": *[_type == "vinylovaPodlaha"][0].tlacitkoPoptavka,
  "poptavkaPvc": *[_type == "pvcPodlaha"][0].tlacitkoPoptavka,
  "poptavkaKoberce": *[_type == "kobercovaPodlaha"][0].tlacitkoPoptavka,
  "poptavkaDrevo": *[_type == "drevenaPodlaha"][0].tlacitkoPoptavka,
  "bfPopup": *[_type == "blackFriday"][0].popupTlacitko
}`

export const BLOG_STRANKA_QUERY = `*[_type == "blogStranka"][0] { stitek, nadpis, podnadpis, odkazClanku, zadneClanky }`

export const SLUZBY_STRANKA_QUERY = `*[_type == "sluzbyStranka"][0] { nadpis, uvodText, uvodOdkaz, kroky[] { emoji, slovo }, vinyl, pvc, koberce, drevo, tlacitkoProdukt, ikonky[] { emoji, text } }`

export const BF_TERMIN_QUERY = `*[_type == "blackFriday"][0] { konecAkce, zacatekAkce }`

export const BLACK_FRIDAY_QUERY = `*[_type == "blackFriday"][0] {
  konecAkce, zacatekAkce,
  topBarOznaceni, topBarSleva, topBarZbytek, topBarDovetek, topBarCta,
  heroBadge, heroSleva, heroNadpisZbytek, heroPodnadpis, heroTlacitko, heroTlacitkoSekundarni,
  "heroFotkaUrl": heroFotka.asset->url,
  "bannerObrazekUrl": bannerObrazek.asset->url,
  videoYoutube,
  videoNadpis,
  body[] { titul, text },
  odstavec, zvyrazenyText, ctaPopupText, adamText,
  produktyNadpis, slevaBadge, zdarmaPopisek,
  seoTitle, seoDescription
}`

export const AKCE_20_QUERY = `*[_type == "akce20"][0] {
  konecAkce, zacatekAkce,
  heroBadge, heroSleva, heroNadpisZbytek, heroPodnadpis, heroTlacitko, heroTlacitkoSekundarni,
  "heroFotkaUrl": heroFotka.asset->url,
  "bannerObrazekUrl": bannerObrazek.asset->url,
  videoYoutube,
  videoNadpis,
  body[] { titul, text },
  odstavec, zvyrazenyText, ctaPopupText, adamText,
  produktyNadpis, slevaBadge, zdarmaPopisek,
  popupStitek, popupNadpis,
  seoTitle, seoDescription
}`

// sekce krátkých videí (pole videaSekce) v dokumentu daného typu — app/components/VideaSekce.tsx
export const VIDEA_SEKCE_QUERY = `*[_type == $typ][0].videaSekce { skryt, nadpis, podnadpis, "videa": videa[] { odkaz, nazev, nahled, "obrazek": vlastniNahled.asset->url } }`
