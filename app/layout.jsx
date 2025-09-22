import { Poppins } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

// Konfigurasi font Poppins untuk tampilan profesional
const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '600', '700']
});

export const metadata = {
  title: {
    default: 'PT Sakti Buana Perkasa',
    template: '%s | PT Sakti Buana Perkasa',
  },
  description: 'Solusi terdepan untuk kebutuhan industri Anda dengan produk dan layanan berkualitas tinggi.',
  openGraph: {
      title: 'PT Sakti Buana Perkasa',
      description: 'Solusi terdepan untuk kebutuhan industri Anda.',
      url: 'https://www.namadomainanda.com', // Ganti dengan domain Anda nanti
      siteName: 'PT Sakti Buana Perkasa',
      images: [
        {
          url: 'https://www.namadomainanda.com/og-image.png', // Buat gambar ini nanti
          width: 1200,
          height: 630,
        },
      ],
      locale: 'id_ID',
      type: 'website',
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