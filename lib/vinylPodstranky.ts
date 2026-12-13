// Podstránky vinylu podle klíčových slov: „vinylová podlaha click" (3 200/měs.) a „vinylová podlaha lepená" (770/měs.).
// Texty zatím v kódu (návrh k odborné kontrole pokládámeee), po schválení se přesunou do Sanity.

import type { RealizaceFoto } from './realizace'
import { REALIZACE } from './realizace'

export type VinylPodstranka = {
  slug: 'click' | 'lepena'
  url: string
  seoTitle: string
  seoDescription: string
  drobecek: string
  heroStitek: string
  heroNadpis: string
  heroPodnadpis: string
  heroBadge: string
  heroFoto: string
  heroFotoAlt: string
  uvodNadpis: string
  uvodOdstavce: string[]
  vKostceNadpis: string
  vKostce: { pojem: string; hodnota: string }[]
  kdyNadpis: string
  kdyPodnadpis: string
  kdyAno: { nadpis: string; body: string[] }
  kdyJinak: { nadpis: string; body: string[]; odkazText: string; odkaz: string }
  benefityNadpis: string
  benefity: { emoji: string; nadpis: string; text: string }[]
  krokyNadpis: string
  krokyPodnadpis: string
  kroky: { nadpis: string; text: string }[]
  galerie: RealizaceFoto[]
  faq: { otazka: string; odpoved: string }[]
}

export const VINYL_ISTRIP = [
  { emoji: '📐', text: 'Zaměření zdarma' },
  { emoji: '⚡', text: 'U vás do 48 hodin' },
  { emoji: '🚛', text: 'Odvoz staré podlahy zdarma' },
  { emoji: '🛡️', text: 'Záruka na práci' },
  { emoji: '📍', text: 'MSK, Zlínský i Olomoucký kraj' },
]

const lepeneNapred = (fotky: RealizaceFoto[]) => [
  ...fotky.filter(f => f.soubor.includes('lepeny')),
  ...fotky.filter(f => !f.soubor.includes('lepeny')),
]

export const VINYL_CLICK: VinylPodstranka = {
  slug: 'click',
  url: '/sluzby/vinylova-podlaha/click',
  seoTitle: 'Vinylová podlaha click — pokládka zámkového vinylu',
  seoDescription: 'Pokládka zámkové vinylové podlahy click a SPC na Moravě. Rychlá montáž bez lepení, kontrola a příprava podkladu, zaměření zdarma do 48 hodin a odvoz staré podlahy zdarma.',
  drobecek: 'Zámkový vinyl (click)',
  heroStitek: 'Zámkový vinyl · MSK, Zlínsko, Olomoucko',
  heroNadpis: 'Vinylová podlaha click — pokládka zámkového vinylu',
  heroPodnadpis: 'Rychlá montáž bez lepení, zato s pečlivou přípravou podkladu. Přijedeme zaměřit do 48 hodin, poradíme s výběrem a podlahu položíme.',
  heroBadge: '🚛 Odvoz staré podlahy zdarma',
  heroFoto: '/realizace/vinyl-stanislavice-obyvak-2.jpg',
  heroFotoAlt: 'Zámková vinylová podlaha v obývacím pokoji — realizace Stanislavice',
  uvodNadpis: 'Co je zámkový vinyl (click)?',
  uvodOdstavce: [
    'Zámkový vinyl, často označovaný jako click vinyl, se nelepí k podkladu. Jednotlivé lamely nebo dlaždice se do sebe zacvaknou zámkovým systémem a podlaha „plave" na podložce. Díky tomu je pokládka rychlejší a bez čekání na zaschnutí lepidla.',
    'Častou variantou je SPC nebo jiný rigidní vinyl s tuhým minerálním jádrem. Je rozměrově stabilnější a lépe snáší změny teplot. Nerovnosti podkladu ale nevyrovná ani on, proto podklad před pokládkou vždy zkontrolujeme a připravíme.',
  ],
  vKostceNadpis: 'Click vinyl v kostce',
  vKostce: [
    { pojem: 'Způsob pokládky', hodnota: 'Plovoucí, lamely se spojují zámkem' },
    { pojem: 'Lepidlo', hodnota: 'Ne, jen podložka pod podlahou' },
    { pojem: 'Konstrukční výška', hodnota: 'Vyšší než u lepeného vinylu (podlaha + podložka)' },
    { pojem: 'Podklad', hodnota: 'Rovný, suchý a pevný' },
    { pojem: 'Podlahové topení', hodnota: 'U vhodných výrobků ano, podle podmínek výrobce' },
    { pojem: 'Kam se hodí', hodnota: 'Byty, domy, kanceláře, rekonstrukce' },
  ],
  kdyNadpis: 'Kdy zvolit zámkový vinyl?',
  kdyPodnadpis: 'Click i lepený vinyl jsou kvalitní řešení. Rozhoduje hlavně podklad, velikost plochy a provoz místnosti.',
  kdyAno: {
    nadpis: 'Click vinyl je dobrá volba, když…',
    body: [
      'chcete rychlou pokládku a místnost potřebujete brzy zpátky',
      'rekonstruujete byt nebo dům a nechcete celoplošně lepit',
      'počítáte s tím, že podlahu jednou budete chtít rozebrat',
      'pokládáme v běžné obytné místnosti nebo kanceláři',
    ],
  },
  kdyJinak: {
    nadpis: 'Spíš zvolte lepený vinyl, když…',
    body: [
      'potřebujete co nejnižší konstrukční výšku, například kvůli dveřím',
      'chcete propojit velkou plochu nebo více místností bez přechodových lišt',
      'záleží vám na co nejtišším došlapu',
      'jde o prostor s velkým provozem, třeba obchod nebo kancelář',
    ],
    odkazText: 'Více o lepeném vinylu',
    odkaz: '/sluzby/vinylova-podlaha/lepena',
  },
  benefityNadpis: 'Proč zvolit zámkový vinyl?',
  benefity: [
    { emoji: '⚡', nadpis: 'Rychlá montáž', text: 'Bez lepidla a bez čekání na zaschnutí, běžný pokoj bývá hotový za den' },
    { emoji: '💧', nadpis: 'Odolný proti vlhkosti', text: 'Samotný materiál vlhkost snáší dobře a snadno se udržuje' },
    { emoji: '🛠', nadpis: 'Jde rozebrat', text: 'Plovoucí podlahu lze v budoucnu rozebrat bez lepidla na podkladu' },
    { emoji: '🎨', nadpis: 'Stovky dekorů', text: 'Imitace dřeva, kamene, betonu a dalších materiálů' },
  ],
  krokyNadpis: 'Pokládka vinylové podlahy click krok za krokem',
  krokyPodnadpis: 'Rychlá montáž stojí na dobré přípravě. Proto ji nevynecháváme.',
  kroky: [
    { nadpis: 'Zaměření zdarma', text: 'Do 48 hodin přijedeme, změříme místnosti a změříme rovinnost podkladu. Přivezeme vzorník a poradíme s výběrem.' },
    { nadpis: 'Příprava podkladu', text: 'Odstraníme starou podlahu a podle potřeby podklad vyrovnáme, aby se lamely nehoupaly a zámky vydržely.' },
    { nadpis: 'Pokládka s dilatací', text: 'Položíme podložku a lamely, u stěn a prahů necháme dilatační spáry podle pokynů výrobce.' },
    { nadpis: 'Lišty a úklid', text: 'Osadíme soklové a přechodové lišty, starou podlahu odvezeme a po sobě uklidíme.' },
  ],
  galerie: REALIZACE.vinyl,
  faq: [
    {
      otazka: 'Jaký je rozdíl mezi click vinylem a lepeným vinylem?',
      odpoved: 'Click vinyl se spojuje zámkem a pokládá se plovoucím způsobem na podložku, bez lepidla. Lepený vinyl se celoplošně přilepí k podkladu. Click je rychlejší na montáž, lepený má nižší konstrukční výšku, tišší došlap a hodí se na velké plochy bez přechodů.',
    },
    {
      otazka: 'Jak dlouho trvá pokládka click vinylu?',
      odpoved: 'Samotná pokládka běžného pokoje bývá hotová za jeden den. Pokud je potřeba odstranit starou podlahu a vyrovnat podklad, může příprava trvat 1–3 dny podle jeho stavu. Přesný harmonogram domluvíme na zaměření.',
    },
    {
      otazka: 'Můžu click vinyl položit na starou podlahu?',
      odpoved: 'Někdy ano. Na pevnou a rovnou dlažbu nebo PVC to často jde, na koberec nebo pružnou plovoucí podlahu ne. Rozhoduje rovinnost a pevnost podkladu, proto to vždy posoudíme na místě.',
    },
    {
      otazka: 'Hodí se zámkový vinyl na podlahové topení?',
      odpoved: 'U většiny click a SPC vinylů ano, s podložkou určenou pro podlahové topení a za podmínek výrobce, například s omezenou teplotou povrchu podlahy. Poradíme vám konkrétní výrobek.',
    },
    {
      otazka: 'Je click vinyl vhodný do koupelny nebo kuchyně?',
      odpoved: 'Do kuchyně a předsíně ano. Materiál je odolný proti vlhkosti, ale u plovoucí podlahy může voda zatéct spoji nebo kolem stěn pod podlahu. Do koupelny proto doporučujeme spíš lepený vinyl a vždy posuzujeme konkrétní výrobek.',
    },
    {
      otazka: 'Vyrovná SPC vinyl nerovný podklad?',
      odpoved: 'Ne. Tuhé jádro sice drobnosti přemostí lépe než měkčí vinyl, ale větší nerovnosti nevyrovná. Lamely by se mohly houpat a zámky praskat. Před pokládkou proto podklad vždy změříme a případně vyrovnáme.',
    },
  ],
}

export const VINYL_LEPENA: VinylPodstranka = {
  slug: 'lepena',
  url: '/sluzby/vinylova-podlaha/lepena',
  seoTitle: 'Vinylová podlaha lepená — pokládka lepeného vinylu',
  seoDescription: 'Pokládka lepené vinylové podlahy na Moravě. Nízká konstrukční výška, tichý došlap, vhodná i na podlahové topení. Příprava podkladu, zaměření zdarma do 48 hodin, odvoz staré podlahy zdarma.',
  drobecek: 'Lepený vinyl',
  heroStitek: 'Lepený vinyl · MSK, Zlínsko, Olomoucko',
  heroNadpis: 'Vinylová podlaha lepená — pokládka lepeného vinylu',
  heroPodnadpis: 'Tichá, pevná a nízká podlaha, která vydrží roky. Připravíme podklad, vinyl celoplošně přilepíme a po sobě uklidíme.',
  heroBadge: '🚛 Odvoz staré podlahy zdarma',
  heroFoto: '/realizace/vinyl-lepeny-bruzovice-1.jpg',
  heroFotoAlt: 'Lepená vinylová podlaha — realizace Bruzovice',
  uvodNadpis: 'Co je lepený vinyl?',
  uvodOdstavce: [
    'Lepený vinyl (označovaný také jako dry back) je tenká vinylová podlaha, která se celoplošně přilepí k podkladu speciálním lepidlem. Podlaha je s podkladem pevně spojená, takže má tichý a pevný došlap a velmi dobře vede teplo.',
    'Protože je tenký, kopíruje každou nerovnost. Výsledek proto stojí na přípravě podkladu: broušení, penetraci a podle potřeby nivelaci. Tu u nás zajišťujeme jako součást realizace.',
  ],
  vKostceNadpis: 'Lepený vinyl v kostce',
  vKostce: [
    { pojem: 'Způsob pokládky', hodnota: 'Celoplošně lepený k podkladu' },
    { pojem: 'Konstrukční výška', hodnota: 'Nízká, jen několik milimetrů' },
    { pojem: 'Podklad', hodnota: 'Velmi rovný, suchý a pevný' },
    { pojem: 'Podlahové topení', hodnota: 'Ano, u vybraných výrobků, s velmi dobrým přenosem tepla' },
    { pojem: 'Velké plochy', hodnota: 'Bez přechodových lišt mezi místnostmi' },
    { pojem: 'Kam se hodí', hodnota: 'Byty, domy, kanceláře, obchody, provozovny' },
  ],
  kdyNadpis: 'Kdy zvolit lepený vinyl?',
  kdyPodnadpis: 'Lepený i click vinyl jsou kvalitní řešení. Rozhoduje hlavně podklad, velikost plochy a provoz místnosti.',
  kdyAno: {
    nadpis: 'Lepený vinyl je dobrá volba, když…',
    body: [
      'máte podlahové topení a chcete co nejlepší přenos tepla',
      'potřebujete nízkou konstrukční výšku, třeba kvůli dveřím',
      'chcete propojit více místností bez přechodových lišt',
      'záleží vám na tichém a pevném došlapu',
      'jde o prostor s velkým provozem, třeba kancelář nebo obchod',
    ],
  },
  kdyJinak: {
    nadpis: 'Spíš zvolte zámkový vinyl, když…',
    body: [
      'chcete co nejrychlejší pokládku bez lepení',
      'počítáte s tím, že podlahu jednou budete chtít rozebrat',
      'jde o menší místnost a nevadí vám o něco vyšší podlaha',
    ],
    odkazText: 'Více o zámkovém vinylu',
    odkaz: '/sluzby/vinylova-podlaha/click',
  },
  benefityNadpis: 'Proč zvolit lepený vinyl?',
  benefity: [
    { emoji: '🏠', nadpis: 'Podlahové topení', text: 'Tenká lepená podlaha velmi dobře vede teplo (u vybraných výrobků)' },
    { emoji: '🔇', nadpis: 'Tichý došlap', text: 'Pevně spojená s podkladem, nezní dutě a nepruží' },
    { emoji: '📏', nadpis: 'Nízká výška', text: 'Jen několik milimetrů, často bez nutnosti zkracovat dveře' },
    { emoji: '🛡', nadpis: 'Dlouhá životnost', text: 'Vydrží i velký provoz, při dobrém podkladu na roky' },
  ],
  krokyNadpis: 'Jak pokládáme lepený vinyl',
  krokyPodnadpis: 'U lepeného vinylu rozhoduje podklad. Proto mu věnujeme nejvíc času.',
  kroky: [
    { nadpis: 'Zaměření zdarma', text: 'Do 48 hodin přijedeme, změříme místnosti, zkontrolujeme podklad a přivezeme vzorník.' },
    { nadpis: 'Příprava podkladu', text: 'Odstraníme starou podlahu, podklad přebrousíme, napenetrujeme a podle potřeby vyrovnáme nivelační stěrkou.' },
    { nadpis: 'Pokládka a lepení', text: 'Vinyl celoplošně přilepíme lepidlem doporučeným výrobcem a přitlačíme, aby dokonale držel.' },
    { nadpis: 'Lišty a úklid', text: 'Osadíme soklové lišty, starou podlahu odvezeme a po sobě uklidíme.' },
  ],
  galerie: lepeneNapred(REALIZACE.vinyl),
  faq: [
    {
      otazka: 'Jaký je rozdíl mezi lepeným vinylem a click vinylem?',
      odpoved: 'Lepený vinyl se celoplošně přilepí k podkladu, má nízkou konstrukční výšku, tichý došlap a velmi dobře vede teplo. Click vinyl se spojuje zámkem a pokládá se plovoucím způsobem na podložku. Je rychlejší na montáž, ale vyšší a potřebuje dilatace.',
    },
    {
      otazka: 'Jak dlouho trvá pokládka lepeného vinylu?',
      odpoved: 'Samotná pokládka běžného pokoje bývá otázkou jednoho dne. Příprava podkladu (demontáž, broušení, penetrace, případně nivelace) může trvat 1–4 dny podle jeho stavu, protože stěrka musí vyschnout. Přesný harmonogram domluvíme na zaměření.',
    },
    {
      otazka: 'Kdy se dá po lepeném vinylu chodit a nastěhovat nábytek?',
      odpoved: 'Záleží na použitém lepidle. Opatrně chodit se obvykle dá ještě týž den, nábytek doporučujeme stěhovat zpravidla až druhý den. Přesné časy vám řekneme podle konkrétního lepidla.',
    },
    {
      otazka: 'Hodí se lepený vinyl na podlahové topení?',
      odpoved: 'Ano, u vybraných výrobků je to jedna z nejlepších voleb. Tenká lepená podlaha velmi dobře vede teplo. Vždy dodržujeme podmínky výrobce podlahy i lepidla, včetně vytápění podkladu před pokládkou.',
    },
    {
      otazka: 'Je lepený vinyl vhodný do koupelny?',
      odpoved: 'Často ano. Materiál je odolný proti vlhkosti a celoplošné lepení nedovolí vodě dostat se pod podlahu tak snadno jako u plovoucí podlahy. Vodotěsná ale není celá podlaha, voda může zatéct u stěn nebo kolem potrubí. Vhodnost vždy posoudíme podle konkrétního výrobku a prostoru.',
    },
    {
      otazka: 'Dá se lepený vinyl položit na starou dlažbu?',
      odpoved: 'Často ano, pokud je dlažba pevná a dobře drží. Spáry je ale potřeba vystěrkovat, jinak by se po čase propsaly do vinylu. Vhodnost i rozsah přípravy posoudíme na zaměření.',
    },
  ],
}
