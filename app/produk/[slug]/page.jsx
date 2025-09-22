import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import FadeIn from '@/components/FadeIn'; // <-- Impor komponen animasi

async function getProductBySlug(slug) {
    const apiUrl = process.env.STRAPI_API_URL;
    const apiToken = process.env.STRAPI_API_TOKEN;
    const fetchUrl = `${apiUrl}/api/produks?filters[slug][$eq]=${slug}&populate=*`;
    try {
        const res = await fetch(fetchUrl, { cache: 'no-store', headers: { 'Authorization': `Bearer ${apiToken}` } });
        if (!res.ok) return null;
        const response = await res.json();
        if (response.data.length === 0) return null;
        return response.data[0];
    } catch (error) {
        console.error("Error fetching single product:", error);
        return null;
    }
}

// Menggunakan destructuring { params } secara langsung
export async function generateMetadata({ params }) {
  const product = await getProductBySlug(params.slug);

  if (!product) {
    return {
      title: 'Produk Tidak Ditemukan',
    };
  }
  
  const attrs = product.attributes || product;
  return {
    title: attrs.namaProduk,
    description: `Detail spesifikasi untuk produk ${attrs.namaProduk} dari PT Sakti Buana Perkasa.`
  };
}


// Menggunakan destructuring { params } secara langsung
export default async function ProductDetailPage({ params }) {
  const product = await getProductBySlug(params.slug);

  if (!product) {
    notFound();
  }

  const attrs = product.attributes || product;
  const { namaProduk, deskripsi, gambarProduk } = attrs;

  const imageUrlPath = attrs.gambarProduk?.data?.attributes?.url || attrs.gambarProduk?.url;
  const fullImageUrl = imageUrlPath ? `${process.env.NEXT_PUBLIC_STRAPI_URL}${imageUrlPath}` : null;

  const renderDeskripsi = (desc) => {
    if (!desc || !Array.isArray(desc)) return <p className="text-base-black">Deskripsi tidak tersedia.</p>;
    return desc.map((block, index) => (
      <p key={index} className="mb-4 leading-relaxed text-gray-700">
        {block.children.map(child => child.text).join('')}
      </p>
    ));
  };

  return (
    <div className="bg-white">
      <FadeIn>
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
              {fullImageUrl ? (
                <Image
                  src={fullImageUrl}
                  alt={`Gambar detail dari ${namaProduk}`}
                  layout="fill"
                  objectFit="cover"
                />
              ) : (
                <div className="bg-gray-100 h-full w-full flex items-center justify-center">
                  <span className="text-gray-500">Gambar tidak tersedia</span>
                </div>
              )}
            </div>
            <div className="flex flex-col py-4">
              <h1 className="text-4xl md:text-5xl font-bold text-dark-blue mb-5 leading-tight">
                {namaProduk}
              </h1>
              <div className="prose max-w-none mb-8">
                {renderDeskripsi(deskripsi)}
              </div>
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
      </FadeIn>
    </div>
  );
}