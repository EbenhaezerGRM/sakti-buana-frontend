import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-base-black text-gray-300">
      <div className="container mx-auto py-12 px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div>
            <h3 className="text-xl font-bold text-white mb-4">PT Sakti Buana Perkasa</h3>
            <p className="text-sm">Solusi profesional dalam fire protection, safety, security, electrical, dan IT infrastructure untuk mendukung keselamatan dan kelancaran bisnis Anda.</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Navigasi</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/produk" className="hover:text-orange-primary transition-colors">Produk</Link></li>
              <li><Link href="/layanan" className="hover:text-orange-primary transition-colors">Layanan</Link></li>
              <li><Link href="/kontak" className="hover:text-orange-primary transition-colors">Hubungi Kami</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Kontak</h3>
            <div className="text-sm space-y-2">
              <p>Graha Tabayama Jl. Jenderal Ahmad Yani No. 75, Lantai 4, Unit 4 Kelurahan Marga Jaya, Kecamatan Bekasi Selatan Kota Bekasi, Jawa Barat 17141 Indonesia.</p>
              <p>Email: ptsaktibuanaperkasa@gmail.com</p>
              <p>WhatsApp / Telepon: 0811 - 8000 - 1724</p>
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