import type { Metadata } from 'next'
import { SOCIAL_OBRAZEK } from '@/lib/socialObrazek'
import './globals.css'
import JsonLd from './components/JsonLd'
import TopBar from './components/TopBar'
import { BfKonecProvider } from './components/BfKonec'
import PevneMezery from './components/PevneMezery'
import UtmZachyt from './components/UtmZachyt'
import { TlacitkaProvider, type TlacitkaData } from './components/Tlacitko'
import { client, BLACK_FRIDAY_QUERY, TLACITKA_QUERY } from '@/lib/sanity'

const LOCAL_BUSINESS_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'HomeAndConstructionBusiness',
  name: 'pokládámeee.cz',
  image: 'https://www.pokladameee.cz/assets/logo/logo-zakladni.svg',
  url: 'https://www.pokladameee.cz',
  telephone: '+420790388487',
  email: 'adam.hajdusek@pokladameee.cz',
  description: 'Profesionální pokládka vinylových, PVC, kobercových a dřevěných podlah v Moravskoslezském, Zlínském a Olomouckém kraji. Zaměření zdarma, odvoz staré podlahy zdarma.',
  address: {
    '@type': 'PostalAddress',
    addressRegion: 'Moravskoslezský kraj',
    addressCountry: 'CZ',
  },
  areaServed: [
    { '@type': 'AdministrativeArea', name: 'Moravskoslezský kraj' },
    { '@type': 'AdministrativeArea', name: 'Zlínský kraj' },
    { '@type': 'AdministrativeArea', name: 'Olomoucký kraj' },
  ],
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '08:00',
    closes: '16:30',
  },
}

export const metadata: Metadata = {
  metadataBase: new URL('https://www.pokladameee.cz'),
  title: {
    default: 'Pokládka podlah na Moravě | Hotovo, než se nadějeteee',
    template: '%s | pokládámeee.cz',
  },
  description: 'Profesionální pokládka vinylových podlah v Moravskoslezském, Zlínském a Olomouckém kraji. Zaměření zdarma do 48 hodin, hotovo, než se nadějeteee. Starou podlahu ekologicky odstraníme. Volejte Adama Hajdušek.',
  keywords: ['vinylová podlaha', 'pokládka podlahy', 'Ostrava', 'MSK', 'Moravskoslezský kraj', 'Zlínský kraj', 'Olomoucký kraj', 'vinyl lepený', 'podlahy Opava', 'podlahy Frýdek-Místek', 'podlahy Zlín', 'podlahy Olomouc', 'pokládámeee'],
  authors: [{ name: 'pokládámeee.cz' }],
  icons: { icon: '/favicon.svg', shortcut: '/favicon.svg' },
  openGraph: {
    title: 'Pokládka podlah na Moravě | Hotovo, než se nadějeteee',
    description: 'Pokládka vinylových podlah v Moravskoslezském, Zlínském a Olomouckém kraji. Zaměření zdarma, hotovo, než se nadějeteee.',
    url: 'https://www.pokladameee.cz',
    siteName: 'pokládámeee.cz',
    locale: 'cs_CZ',
    type: 'website',
    images: SOCIAL_OBRAZEK,
  },
  // X (Twitter) bez vlastního obrázku převezme og:image
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true },
  alternates: { canonical: 'https://www.pokladameee.cz' },
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  let topBarData = null
  try {
    topBarData = await client.fetch(BLACK_FRIDAY_QUERY)
  } catch {}

  let tlacitka: TlacitkaData = null
  try {
    tlacitka = await client.fetch<TlacitkaData>(TLACITKA_QUERY)
  } catch {}

  return (
    <html lang="cs">
      <head>
        <meta name="facebook-domain-verification" content="i0msi8iow5buf0pdxat9qi7mqtof5m" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
        <script dangerouslySetInnerHTML={{ __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-MK4KFBF8');` }} />
        <JsonLd data={LOCAL_BUSINESS_JSON_LD} />
      </head>
      <body>
        <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-MK4KFBF8" height="0" width="0" style={{ display: 'none', visibility: 'hidden' }} /></noscript>
        <BfKonecProvider konec={topBarData?.konecAkce} zacatek={topBarData?.zacatekAkce}>
          <TlacitkaProvider data={tlacitka}>
            <TopBar data={topBarData} />
            {children}
            <PevneMezery />
            <UtmZachyt />
          </TlacitkaProvider>
        </BfKonecProvider>
      </body>
    </html>
  )
}
