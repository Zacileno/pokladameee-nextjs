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

// stejná místnost nesmí být v galerii i v úvodní fotce; na stránce click nejsou fotky lepeného vinylu (Bruzovice)
const bez = (fotky: RealizaceFoto[], vynechat: string[]) => fotky.filter(f => !vynechat.includes(f.soubor))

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
  heroFoto: 'https://cdn.sanity.io/images/8cvsenqb/production/4d875634e7a7b950563238e844cb6623e4bbc82a-2000x1500.jpg?w=1600&auto=format',
  heroFotoAlt: 'Zámková vinylová podlaha v obývacím pokoji — realizace Stanislavice',
  uvodNadpis: 'Co je zámkový vinyl (click)?',
  uvodOdstavce: [
    'Zámkový vinyl, často označovaný jako click vinyl, se nelepí k podkladu. Jednotlivé lamely nebo dlaždice se do sebe zacvaknou zámkovým systémem a podlaha „plave" na podložce. Díky tomu je pokládka rychlejší a bez čekání na zaschnutí lepidla.',
    'Častou variantou je SPC nebo jiný rigidní vinyl s tuhým minerálním jádrem. Je rozměrově stabilnější a lépe snáší změny teplot. Nerovnosti podkladu ale nevyrovná ani on, proto podklad před pokládkou vždy zkontrolujeme a připravíme.',
  ],
  vKostceNadpis: 'Click vinyl v kostce',
  vKostce: [
    { pojem: 'Způsob pokládky', hodnota: 'Plovoucí, lamely se spojují zámkem' },
    { pojem: 'Lepidlo', hodnota: 'Ne, pokládá se na vhodnou podložku' },
    { pojem: 'Konstrukční výška', hodnota: 'Vyšší než u lepeného vinylu (podlaha + podložka)' },
    { pojem: 'Podklad', hodnota: 'Rovný, suchý a pevný (podle potřeby vyrovnáme samonivelační stěrkou)' },
    { pojem: 'Těžký nábytek', hodnota: 'Nejde bodově zatížit, třeba vestavěnými skříněmi nebo kuchyňskou linkou' },
    { pojem: 'Podlahové topení', hodnota: 'U vhodných výrobků ano, podle podmínek výrobce' },
    { pojem: 'Kam se hodí', hodnota: 'Byty, rodinné domy i komerční prostory' },
  ],
  kdyNadpis: 'Kdy zvolit zámkový vinyl?',
  kdyPodnadpis: 'Click i lepený vinyl jsou kvalitní řešení. Rozhoduje hlavně podklad, velikost plochy a provoz místnosti.',
  kdyAno: {
    nadpis: 'Click vinyl je dobrá volba, když…',
    body: [
      'chcete rychlou pokládku a místnost potřebujete brzy zpátky',
      'rekonstruujete byt nebo dům a nechcete celoplošně lepit',
      'počítáte s tím, že podlahu jednou budete chtít rozebrat',
      'jde o byt, rodinný dům nebo komerční prostor',
    ],
  },
  kdyJinak: {
    nadpis: 'Spíš zvolte lepený vinyl, když…',
    body: [
      'potřebujete co nejnižší konstrukční výšku, například kvůli dveřím',
      'chcete propojit velkou plochu nebo více místností bez přechodových lišt',
      'záleží vám na co nejtišším došlapu',
      'na podlahu přijdou vestavěné skříně, kuchyňská linka nebo jiný těžký nábytek',
    ],
    odkazText: 'Více o lepeném vinylu',
    odkaz: '/sluzby/vinylova-podlaha/lepena',
  },
  benefityNadpis: 'Proč zvolit zámkový vinyl?',
  benefity: [
    { emoji: '⚡', nadpis: 'Rychlá montáž', text: 'Bez celoplošného lepení a bez čekání na zaschnutí lepidla' },
    { emoji: '💧', nadpis: 'Odolný proti vlhkosti', text: 'Samotný materiál vlhkost snáší dobře a snadno se udržuje' },
    { emoji: '🛠', nadpis: 'Jde rozebrat', text: 'Plovoucí podlahu lze v budoucnu rozebrat bez lepidla na podkladu' },
    { emoji: '🎨', nadpis: 'Stovky dekorů', text: 'Imitace dřeva, kamene, betonu a dalších materiálů' },
  ],
  krokyNadpis: 'Pokládka vinylové podlahy click krok za krokem',
  krokyPodnadpis: 'Rychlá montáž stojí na dobré přípravě. Proto ji nevynecháváme.',
  kroky: [
    { nadpis: 'Zaměření zdarma', text: 'Do 48 hodin přijedeme, změříme místnosti a změříme rovinnost podkladu. Přivezeme vzorník a poradíme s výběrem.' },
    { nadpis: 'Příprava podkladu', text: 'Odstraníme starou podlahu a podle potřeby podklad vyrovnáme samonivelační stěrkou, aby se lamely nehoupaly a zámky vydržely.' },
    { nadpis: 'Pokládka s dilatací', text: 'Položíme podložku a lamely, u stěn a prahů necháme dilatační spáry podle pokynů výrobce.' },
    { nadpis: 'Lišty a úklid', text: 'Osadíme soklové a přechodové lišty, starou podlahu odvezeme a po sobě uklidíme.' },
  ],
  galerie: bez(REALIZACE.vinyl, ['vinyl-lepeny-bruzovice-1', 'vinyl-lepeny-bruzovice-2', 'vinyl-stanislavice-obyvak-2']),
  faq: [
    {
      otazka: 'Jaký je rozdíl mezi click vinylem a lepeným vinylem?',
      odpoved: 'Click vinyl se spojuje zámkem a pokládá se plovoucím způsobem na podložku, bez lepidla. Lepený vinyl se celoplošně přilepí k podkladu. Click je rychlejší na montáž, lepený má nižší konstrukční výšku, tišší došlap a hodí se na velké plochy bez přechodů.',
    },
    {
      otazka: 'Jak dlouho trvá pokládka click vinylu?',
      odpoved: 'Samotná pokládka bývá otázkou jednoho dne. Příprava podkladu (demontáž staré krytiny, případně vyrovnání) ale může trvat 1–4 dny podle jeho skutečného stavu, který se často naplno ukáže až po odstranění staré podlahy. Přesný harmonogram domluvíme na zaměření.',
    },
    {
      otazka: 'Můžu click vinyl položit na starou podlahu?',
      odpoved: 'Někdy ano. Na pevnou a rovnou dlažbu nebo PVC to často jde, na koberec nebo pružnou plovoucí podlahu ne. Rozhoduje rovinnost a pevnost podkladu, proto to vždy posoudíme na místě.',
    },
    {
      otazka: 'Hodí se zámkový vinyl na podlahové topení?',
      odpoved: 'Často ano, vždy ale záleží na konkrétním výrobku, podložce a typu topení. Lepený vinyl má lepší přenos tepla, proto se na podlahové topení hodí o něco lépe. S výběrem vám rádi poradíme.',
    },
    {
      otazka: 'Je click vinyl vhodný do koupelny nebo kuchyně?',
      odpoved: 'Vinylový materiál je odolný proti vlhkosti, to ale neznamená, že je vodotěsná celá hotová podlaha. U plovoucí podlahy se voda může dostat přes spoje, kolem stěn nebo potrubí pod podlahu. Vhodnost do koupelny proto vždy posuzujeme podle konkrétního výrobku a způsobu pokládky.',
    },
    {
      otazka: 'Vyrovná SPC vinyl nerovný podklad?',
      odpoved: 'Ne. I přes tuhé jádro SPC nebo rigidní podlaha sama o sobě nerovnosti podkladu nevyrovná. Pokud podklad není dostatečně rovný, mohou se dílce houpat, pružit a časem se poškodit zámky nebo hrany. Před pokládkou proto podklad vždy změříme a případně vyrovnáme samonivelační stěrkou.',
    },
    {
      otazka: 'Můžu na click vinyl postavit kuchyňskou linku nebo vestavěné skříně?',
      odpoved: 'Ne. SPC ani jiný zámkový vinyl nemůžete bodově zatížit. Plovoucí podlaha potřebuje volně pracovat a vestavěné skříně, kuchyňská linka nebo jiný hodně těžký nábytek by ji v tom omezily. Podlaha by se pak mohla vlnit a poškodit by se mohly zámky. Pokud s takovým nábytkem počítáte, poradíme vám na zaměření. Často je lepší volbou lepený vinyl.',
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
  heroFoto: 'https://cdn.sanity.io/images/8cvsenqb/production/22ad582e01a613a73ccc5dd14193fe83fa3f5601-1536x1024.webp?w=1600&auto=format',
  heroFotoAlt: 'Lepená vinylová podlaha v podkrovním pokoji — realizace Bruzovice',
  uvodNadpis: 'Co je lepený vinyl?',
  uvodOdstavce: [
    'Lepený vinyl (označovaný také jako dry back) je tenká vinylová podlaha, která se celoplošně přilepí k podkladu speciálním lepidlem. Podlaha je s podkladem pevně spojená, takže má tichý a pevný došlap a velmi dobře vede teplo.',
    'Protože je tenký, kopíruje každou nerovnost. Výsledek proto stojí na přípravě podkladu: broušení, penetraci a nivelaci. Nivelaci neděláme jen podle potřeby, ale vždy. Celou přípravu u nás zajišťujeme jako součást realizace. Lepený vinyl je naše hlavní specializace a pracujeme s prémiovými kolekcemi od ověřených výrobců.',
  ],
  vKostceNadpis: 'Lepený vinyl v kostce',
  vKostce: [
    { pojem: 'Způsob pokládky', hodnota: 'Celoplošně lepený k podkladu' },
    { pojem: 'Konstrukční výška', hodnota: 'Nízká, jen několik milimetrů' },
    { pojem: 'Podklad', hodnota: 'Velmi rovný, suchý a pevný, vždy ho vyrovnáme nivelací' },
    { pojem: 'Podlahové topení', hodnota: 'Ano, prohřeje se rychleji a natáhne do sebe okolní teplotu (u vybraných výrobků)' },
    { pojem: 'Výměna lamely', hodnota: 'Kdykoliv, bez rozebírání celé podlahy' },
    { pojem: 'Voda', hodnota: 'Po zaschnutí lepidla je podlaha voděodolná' },
    { pojem: 'Velké plochy', hodnota: 'Bez přechodových lišt mezi místnostmi' },
    { pojem: 'Kam se hodí', hodnota: 'Obytné i komerční prostory' },
  ],
  kdyNadpis: 'Kdy zvolit lepený vinyl?',
  kdyPodnadpis: 'Lepený i click vinyl jsou kvalitní řešení. Rozhoduje hlavně podklad, velikost plochy a provoz místnosti.',
  kdyAno: {
    nadpis: 'Lepený vinyl je dobrá volba, když…',
    body: [
      'máte podlahové topení a chcete, aby se podlaha rychle prohřála',
      'potřebujete nízkou konstrukční výšku, třeba kvůli dveřím',
      'chcete propojit více místností bez přechodových lišt',
      'záleží vám na tichém a pevném došlapu',
      'jde o prostor s velkým provozem, třeba kancelář nebo obchod',
      'chcete mít jistotu, že poškozenou lamelu půjde kdykoliv vyměnit',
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
    { emoji: '🏠', nadpis: 'Podlahové topení', text: 'Prohřeje se rychleji a natáhne do sebe okolní teplotu (u vybraných výrobků)' },
    { emoji: '🔇', nadpis: 'Tichý došlap', text: 'Pevně spojená s podkladem, nezní dutě a nepruží' },
    { emoji: '📏', nadpis: 'Nízká výška', text: 'Jen několik milimetrů, často bez nutnosti zkracovat dveře' },
    { emoji: '🛡', nadpis: 'Dlouhá životnost', text: 'Vydrží i velký provoz, při dobrém podkladu na roky' },
    { emoji: '🔨', nadpis: 'Výměna jedné lamely', text: 'Poškozenou lamelu jde kdykoliv vyměnit bez rozebírání celé podlahy' },
    { emoji: '💧', nadpis: 'Voděodolná', text: 'Po zaschnutí lepidla je podlaha voděodolná' },
  ],
  krokyNadpis: 'Jak pokládáme lepený vinyl',
  krokyPodnadpis: 'U lepeného vinylu rozhoduje podklad. Proto mu věnujeme nejvíc času.',
  kroky: [
    { nadpis: 'Zaměření zdarma', text: 'Do 48 hodin přijedeme, změříme místnosti, zkontrolujeme podklad a přivezeme vzorník.' },
    { nadpis: 'Příprava podkladu', text: 'Odstraníme starou podlahu, podklad přebrousíme, napenetrujeme a vždy vyrovnáme nivelační stěrkou.' },
    { nadpis: 'Pokládka a lepení', text: 'Vinyl celoplošně přilepíme lepidlem doporučeným výrobcem a přitlačíme, aby dokonale držel.' },
    { nadpis: 'Lišty a úklid', text: 'Osadíme soklové lišty, starou podlahu odvezeme a po sobě uklidíme.' },
  ],
  galerie: lepeneNapred(bez(REALIZACE.vinyl, ['vinyl-lepeny-bruzovice-2'])),
  faq: [
    {
      otazka: 'Jaký je rozdíl mezi lepeným vinylem a click vinylem?',
      odpoved: 'Lepený vinyl se celoplošně přilepí k podkladu, má nízkou konstrukční výšku, tichý došlap a velmi dobře vede teplo. Click vinyl se spojuje zámkem a pokládá se plovoucím způsobem na podložku. Je rychlejší na montáž, ale vyšší a potřebuje dilatace. U lepeného vinylu navíc jde poškozenou lamelu vyměnit bez rozebírání celé podlahy.',
    },
    {
      otazka: 'Jak dlouho trvá pokládka lepeného vinylu?',
      odpoved: 'Samotná pokládka bývá otázkou jednoho dne. Příprava podkladu (demontáž staré krytiny, broušení, penetrace a nivelace) ale může trvat 1–4 dny podle jeho skutečného stavu, který se často naplno ukáže až po odstranění staré podlahy. Přesný harmonogram domluvíme na zaměření.',
    },
    {
      otazka: 'Kdy se dá po lepeném vinylu chodit a nastěhovat nábytek?',
      odpoved: 'Záleží na použitém lepidle. Opatrně chodit se obvykle dá ještě týž den, nábytek doporučujeme stěhovat zpravidla až druhý den. Přesné časy vám řekneme podle konkrétního lepidla.',
    },
    {
      otazka: 'Hodí se lepený vinyl na podlahové topení?',
      odpoved: 'Ano, u vybraných výrobků je to jedna z nejlepších voleb. Tenká lepená podlaha se prohřeje rychleji a natáhne do sebe okolní teplotu. Vždy dodržujeme podmínky výrobce podlahy i lepidla, včetně vytápění podkladu před pokládkou.',
    },
    {
      otazka: 'Je lepený vinyl vhodný do koupelny?',
      odpoved: 'Ano. Po zaschnutí lepidla je lepená podlaha voděodolná, a proto ji pokládáme i do koupelen, kuchyní a předsíní. Voděodolná ale neznamená vodotěsná vana: voda, která zůstane dlouho stát, se může dostat kolem soklů nebo potrubí. Vhodnost do konkrétní koupelny posoudíme na zaměření.',
    },
    {
      otazka: 'Dá se lepený vinyl položit na starou dlažbu?',
      odpoved: 'Často ano, pokud je dlažba pevná a dobře drží. Podklad pak vždy přebrousíme, napenetrujeme a vyrovnáme nivelační stěrkou, aby se spáry po čase nepropsaly do vinylu. Vhodnost posoudíme na zaměření.',
    },
  ],
}
