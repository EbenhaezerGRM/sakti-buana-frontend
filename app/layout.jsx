import { Poppins } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '600', '700']
});

export const metadata = {
  title: {
    default: 'PT Sakti Buana Perkasa | Fire & Safety, Security, Electrical, IT Solutions',
    template: '%s | PT Sakti Buana Perkasa',
  },
  description: 'PT Sakti Buana Perkasa adalah penyedia solusi fire & safety, keamanan, electrical, dan IT networking terpercaya dengan standar nasional & internasional.',
  keywords: [
    'fire safety',
    'fire protection',
    'APAR',
    'hydrant',
    'genset',
    'trafo',
    'AC',
    'networking',
    'CCTV',
    'peralatan keselamatan kerja',
    'PT Sakti Buana Perkasa',
    'general kontraktor',
    'supplier mekanikal elektrikal',
    'fire protection engineering',
    'spare parts',
    'refilling APAR',
    'solusi keamanan',
    'solusi electrical',
    'solusi IT',
    'integrated solutions',
    'safety equipment',
    'industrial safety',
    'business safety solutions',
    'murah berkualitas',
    'fire & safety solutions murah',
    'security systems',
    'electrical solutions',
    'IT networking solutions',
    'professional services',
    'terpercaya',
    'Indonesia',
    'Jakarta'
  ],
  openGraph: {
    title: 'PT Sakti Buana Perkasa | Solusi Fire & Safety, Security, Electrical, IT',
    description: 'Solusi terpadu untuk keselamatan, keamanan, dan kelancaran operasional perusahaan Anda.',
    url: 'https://www.saktibuanaperkasa.com',
    siteName: 'PT Sakti Buana Perkasa',
    images: [
      {
        url: 'https://www.saktibuanaperkasa.com/og-image.png',
        width: 1200,
        height: 630,
        alt: 'PT Sakti Buana Perkasa Logo & Tagline',
      },
    ],
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PT Sakti Buana Perkasa',
    description: 'Perusahaan solusi fire & safety, keamanan, electrical, dan IT terpercaya.',
    images: ['https://www.saktibuanaperkasa.com/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className={`${poppins.className} bg-slate-50 text-base-black`}>
        <Navbar />
        <main>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}