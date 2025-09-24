import Link from 'next/link';
import FadeIn from '@/components/FadeIn';

export default function HomePage() {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "PT Sakti Buana Perkasa",
    "url": "https://www.saktibuanaperkasa.com",
    "logo": "https://www.saktibuanaperkasa.com/logo.png",
    "description": "PT Sakti Buana Perkasa Adalah Solusi terpadu untuk keselamatan, keamanan, dan kelancaran operasional perusahaan Anda.",
    "email": "ptsaktibuanaperkasa@gmail.com",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+62-811-8000-1724",
      "contactType": "Customer Service",
      "areaServed": "ID",
      "availableLanguage": ["Indonesian","English"]
    },
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Graha Tabayama Jl. Jenderal Ahmad Yani No. 75, Lantai 4, Unit 4, Kelurahan Marga Jaya, Kecamatan Bekasi Selatan",
      "addressLocality": "Kota Bekasi",
      "addressRegion": "Jawa Barat",
      "postalCode": "17141",
      "addressCountry": "ID"
    }
  };

  return (
    <section className="relative flex items-center justify-center h-screen bg-white">
      <script 
        type="application/ld+json" 
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }} 
      />

      <FadeIn>
        <div className="absolute inset-0 bg-base-black opacity-60"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center" 
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=2070&auto=format&fit=crop')" }}>
        </div>
        <div className="relative z-10 text-center px-6">
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-4 drop-shadow-lg">
            PT Sakti Buana Perkasa
          </h1>
          <h2 className="text-xl text-white max-w-3xl mx-auto mb-8 font-light drop-shadow-md">
            General Kontraktor, Supplier Mekanikal & Elektrikal, Fire Protection Engineering, Spare Parts, Refilling APAR, Generator Set, Hydrant.
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/produk" 
              className="bg-orange-primary text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-orange-600 transition-all duration-300 transform hover:scale-105 shadow-xl">
              Lihat Produk Kami
            </Link>
            <Link href="/kontak" 
              className="bg-fire-red text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-red-800 transition-all duration-300 transform hover:scale-105 shadow-xl">
              Hubungi Kami
            </Link>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}