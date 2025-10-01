import Link from 'next/link';
import Image from 'next/image';
import FadeIn from '@/components/FadeIn'; 

export const metadata = {
  title: 'Produk Unggulan - PT Sakti Buana Perkasa',
  description: 'Temukan produk unggulan dari PT Sakti Buana Perkasa. Produk andal untuk mekanikal, elektrikal, dan fire protection dengan kualitas terbaik.',
};

const staticProducts = [
  {
    id: 1,
    namaProduk: 'Panel Listrik Tegangan Rendah',
    slug: 'panel-listrik-tegangan-rendah',
    imageUrl: '/images/produk-1.jpg', 
    deskripsiSingkat: 'Panel distribusi listrik yang andal dan aman untuk berbagai kebutuhan industri.'
  },
  {
    id: 2,
    namaProduk: 'Sistem Pompa Hydrant',
    slug: 'sistem-pompa-hydrant',
    imageUrl: '/images/produk-2.jpg',
    deskripsiSingkat: 'Solusi fire protection lengkap dengan pompa hydrant berkualitas tinggi.'
  },
  {
    id: 3,
    namaProduk: 'Kabel Tray & Ladder',
    slug: 'kabel-tray-ladder',
    imageUrl: '/images/produk-3.jpg',
    deskripsiSingkat: 'Manajemen kabel yang rapi dan terstruktur untuk instalasi elektrikal Anda.'
  },
];

export default function ProdukPage() {
  return (
    <div className="bg-slate-50">
      <FadeIn>
        <div className="container mx-auto py-20 px-6">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-dark-blue mb-3">
              Produk Unggulan Kami
            </h1>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              Produk andal yang dirancang untuk melindungi, mendukung, dan memperkuat bisnis Anda.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {staticProducts.map((product) => (
              <Link href={`/produk/${product.slug}`} key={product.id} className="group block">
                <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 ease-in-out flex flex-col h-full transform hover:-translate-y-2 border-b-4 border-transparent group-hover:border-orange-primary">
                  <div className="relative h-64 w-full overflow-hidden">
                    <Image
                      src={product.imageUrl}
                      alt={`Gambar dari ${product.namaProduk}`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
                    />
                  </div>
                  <div className="p-6 flex-grow flex flex-col">
                    <h3 className="text-xl font-bold text-base-black flex-grow" title={product.namaProduk}>
                      {product.namaProduk}
                    </h3>
                    <div className="mt-4">
                      <span className="text-orange-primary font-bold text-lg group-hover:text-fire-red transition-colors duration-300">
                        Lihat Detail →
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </FadeIn>
    </div>
  );
}