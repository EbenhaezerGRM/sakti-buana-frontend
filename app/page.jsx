import Link from 'next/link';
import FadeIn from '@/components/FadeIn'; // <-- Impor komponen animasi

export default function HomePage() {
  return (
    <section className="relative flex items-center justify-center h-screen bg-white">
      <FadeIn>
        {/* Background overlay gelap untuk kontras */}
        <div className="absolute inset-0 bg-base-black opacity-60"></div>
        
        {/* Gambar latar (ganti URL gambar ini dengan gambar Anda sendiri jika ada) */}
        <div 
          className="absolute inset-0 bg-cover bg-center" 
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=2070&auto=format&fit=crop')" }}>
        </div>

        {/* Konten di tengah */}
        <div className="relative z-10 text-center px-6">
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-4 drop-shadow-lg">
            Solusi Andal untuk Industri Anda
          </h1>
          <p className="text-xl text-white max-w-3xl mx-auto mb-8 font-light drop-shadow-md">
            PT Sakti Buana Perkasa berkomitmen untuk menyediakan produk dan layanan terbaik yang memenuhi standar kualitas tertinggi.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/produk" 
              className="bg-orange-primary text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-orange-600 transition-all duration-300 transform hover:scale-105 shadow-xl">
              Lihat Produk Kami
            </Link>
            <Link href="/hubungi-kami" 
              className="bg-fire-red text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-red-800 transition-all duration-300 transform hover:scale-105 shadow-xl">
              Hubungi Kami
            </Link>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}