import type { Metadata, Viewport } from 'next';
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
  display: 'swap',
});

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  weight: ['500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Laxmi Narayan Printers (LNP) | Commercial Offset, Signage & Print House in Lucknow',
  description:
    'Laxmi Narayan Printers (LNP) in Kalyanpur, Lucknow — multi-color offset printing, PicoJet hoardings, glow signs, UV cards, corporate stationery & event branding. Quality checked at every stage.',
  keywords: [
    'Laxmi Narayan Printers',
    'LNP Lucknow',
    'printing press Kalyanpur Lucknow',
    'commercial offset printing Lucknow',
    'hoardings glow sign boards Lucknow',
    'corporate stationery UV wedding cards Lucknow',
  ],
  openGraph: {
    title: 'Laxmi Narayan Printers (LNP) | Commercial Offset & Signage, Lucknow',
    description:
      'Commercial offset, PicoJet hoardings, glow signs, UV cards & corporate stationery in Kalyanpur, Lucknow.',
    type: 'website',
    locale: 'en_IN',
    url: 'https://laxminarayanprinters.vercel.app',
  },
};

export const viewport: Viewport = {
  themeColor: '#161e2e',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

const LOCAL_BUSINESS_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Laxmi Narayan Printers',
  alternateName: 'LNP',
  url: 'https://laxminarayanprinters.vercel.app',
  telephone: '+919839350794',
  email: 'laxminarayanprinters01@gmail.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'C-38, Nehru Vihar Colony, Behind Jagrani Hospital, Kanchna Bihari Marg, Kalyanpur',
    addressLocality: 'Lucknow',
    addressRegion: 'Uttar Pradesh',
    postalCode: '226022',
    addressCountry: 'IN',
  },
  areaServed: {
    '@type': 'City',
    name: 'Lucknow',
  },
  hasMap:
    'https://www.google.com/maps/place/LAXMI+NARAYAN+PRINTERS/@26.8989089,80.9686019,17z/data=!3m1!4b1!4m6!3m5!1s0x3999579f5dfed2f7:0x759c696ee6bd418e!8m2!3d26.8989041!4d80.9711768!16s%2Fg%2F11q88twnnl',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${playfairDisplay.variable}`}
      suppressHydrationWarning
    >
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var t=localStorage.getItem('lnp-theme');if(t==='light'){document.documentElement.dataset.theme='light';}}catch(e){}",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(LOCAL_BUSINESS_SCHEMA) }}
        />
        {children}
      </body>
    </html>
  );
}
