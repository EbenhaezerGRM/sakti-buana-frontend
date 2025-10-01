import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

const staticProducts = [
  {
    id: 1,
    namaProduk: 'Panel Listrik Tegangan Rendah',
    slug: 'panel-listrik-tegangan-rendah',
    imageUrl: '/images/produk-1.jpg',
    deskripsiLengkap: 'Panel Listrik Tegangan Rendah (LVDP) kami dirancang khusus untuk distribusi daya yang efisien dan aman di fasilitas industri, komersial, dan residensial. Dibuat dengan komponen berkualitas tinggi, panel kami memastikan keandalan operasional dan kemudahan perawatan.'
  },
  {
    id: 2,
    namaProduk: 'Sistem Pompa Hydrant',
    slug: 'sistem-pompa-hydrant',
    imageUrl: '/images/produk-2.jpg',
    deskripsiLengkap: 'Sistem pompa hydrant kami adalah garda terdepan dalam proteksi kebakaran gedung Anda. Terdiri dari jockey pump, electric pump, dan diesel pump yang bekerja secara otomatis, sistem ini menjamin pasokan air yang konstan dan bertekanan tinggi saat dibutuhkan.'
  },
  {
    id: 3,
    namaProduk: 'Kabel Tray & Ladder',
    slug: 'kabel-tray-ladder',
    imageUrl: '/images/produk-3.jpg',
    deskripsiLengkap: 'Sediakan jalur yang aman dan terorganisir untuk instalasi kabel Anda dengan sistem kabel tray dan ladder kami. Tersedia dalam berbagai ukuran dan bahan, produk kami cocok untuk lingkungan indoor maupun outdoor, melindungi kabel dari kerusakan fisik.'
  },
];

function getProductBySlug(slug) {
  return staticProducts.find(p => p.slug === slug);
}

export async function generateMetadata({ params }) {
  const product = getProductBySlug(params.slug);
  if (!product) {
    return { title: 'Produk Tidak Ditemukan' };
  }
  return {
    title: product.namaProduk,
    description: product.deskripsiLengkap.substring(0, 160)
  };
}

export default function ProductDetailPage({ params }) {
  const product = getProductBySlug(params.slug);

  if (!product) {
    notFound();
  }

  const { namaProduk, deskripsiLengkap, imageUrl } = product;

  return (
    <div className="bg-white">
      <div className="container mx-auto max-w-6xl py-12 px-6">
        <div className="mb-8 text-md text-gray-600">
          <Link href="/" className="hover:text-orange-primary">Beranda</Link>
          <span className="mx-2">/</span>
          <Link href="/produk" className="hover:text-orange-primary">Produk</Link>
          <span className="mx-2">/</span>
          <span className="font-semibold text-base-black">{namaProduk}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="w-full h-80 lg:h-[500px] relative shadow-xl rounded-xl overflow-hidden">
            <Image
              src={imageUrl}
              alt={`Gambar detail dari ${namaProduk}`}
              fill
              sizes="(max-width: 1200px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col py-4">
            <h1 className="text-4xl md:text-5xl font-bold text-dark-blue mb-5 leading-tight">
              {namaProduk}
            </h1>
            <p className="text-gray-700 leading-relaxed mb-8">
              {deskripsiLengkap}
            </p>
            <div className="mt-auto pt-6 space-y-4">
              <a href="/hubungi-kami" 
                 className="w-full text-center block bg-fire-red text-white font-bold text-lg py-4 px-6 rounded-lg hover:bg-red-800 transition-colors duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                Minta Penawaran
              </a>
              <Link href="/produk" className="block text-center text-orange-primary font-semibold hover:underline">
                ← Kembali ke Semua Produk
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}