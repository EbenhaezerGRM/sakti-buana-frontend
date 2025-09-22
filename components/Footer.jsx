import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-base-black text-gray-300">
      <div className="container mx-auto py-12 px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div>
            <h3 className="text-xl font-bold text-white mb-4">PT Sakti Buana Perkasa</h3>
            <p className="text-sm">Menyediakan solusi industri terdepan dengan produk dan layanan berkualitas tinggi.</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Navigasi</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/produk" className="hover:text-orange-primary transition-colors">Produk</Link></li>
              <li><Link href="/layanan" className="hover:text-orange-primary transition-colors">Layanan</Link></li>
              <li><Link href="/tentang" className="hover:text-orange-primary transition-colors">Tentang Kami</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Kontak</h3>
            <div className="text-sm space-y-2">
              <p>Jl. Industri Utama No. 123, Bekasi</p>
              <p>Email: info@saktibuanaperkasa.com</p>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-gray-700 text-center text-sm">
          <p>&copy; {currentYear} PT Sakti Buana Perkasa. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}