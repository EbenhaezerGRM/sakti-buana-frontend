import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import FadeIn from '@/components/FadeIn'; // <-- Impor komponen animasi

async function getPortfolioBySlug(slug) {
    const apiUrl = process.env.STRAPI_API_URL;
    const apiToken = process.env.STRAPI_API_TOKEN;
    // populate=gambarProjek akan mengambil semua gambar yang terhubung
    const fetchUrl = `${apiUrl}/api/portofolios?filters[slug][$eq]=${slug}&populate=gambarProjek`;
    try {
        const res = await fetch(fetchUrl, { cache: 'no-store', headers: { 'Authorization': `Bearer ${apiToken}` } });
        if (!res.ok) return null;
        const response = await res.json();
        if (response.data.length === 0) return null;
        return response.data[0];
    } catch (error) {
        return null;
    }
}

export async function generateMetadata({ params }) {
    const portfolio = await getPortfolioBySlug(params.slug);
    if (!portfolio) return { title: 'Proyek Tidak Ditemukan' };
    const attrs = portfolio.attributes || portfolio;
    return { title: attrs.namaProjek, description: `Detail proyek ${attrs.namaProjek}.` };
}

export default async function PortfolioDetailPage({ params }) {
  const portfolio = await getPortfolioBySlug(params.slug);
  if (!portfolio) notFound();

  const attrs = portfolio.attributes || portfolio;
  const { namaProjek, klien, deskripsiProjek } = attrs;

  // Mengambil array gambar dari data
  const images = attrs.gambarProjek || [];

  // Fungsi untuk merender deskripsi dari format Rich Text
  const renderDeskripsi = (desc) => {
    if (!desc || !Array.isArray(desc)) return <p className="text-gray-700">Deskripsi proyek tidak tersedia.</p>;
    return desc.map((block, index) => (
      <p key={index} className="mb-4 leading-relaxed text-gray-700">
        {block.children.map(child => child.text).join('')}
      </p>
    ));
  };

  return (
    <div className="bg-white py-20 px-6">
      <FadeIn>
        <div className="container mx-auto max-w-5xl">
          {/* Navigasi Breadcrumbs */}
          <div className="mb-8 text-md text-gray-600">
            <Link href="/" className="hover:text-orange-primary">Beranda</Link>
            <span className="mx-2">/</span>
            <Link href="/portofolio" className="hover:text-orange-primary">Portofolio</Link>
            <span className="mx-2">/</span>
            <span className="font-semibold text-base-black">{namaProjek}</span>
          </div>
          
          {/* Header Proyek */}
          <div className="text-center mb-12">
              <p className="text-orange-primary font-semibold">Klien: {klien || 'Tidak disebutkan'}</p>
              <h1 className="text-4xl md:text-5xl font-bold text-dark-blue mt-2">{namaProjek}</h1>
          </div>

          {/* === GALERI GAMBAR PROYEK === */}
          {images.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
                  {images.map(img => (
                      <div key={img.id} className="relative h-80 w-full shadow-lg rounded-lg overflow-hidden">
                          <Image
                              src={`${process.env.NEXT_PUBLIC_STRAPI_URL}${img.url}`}
                              alt={img.alternativeText || `Gambar proyek ${namaProjek}`}
                              layout="fill"
                              objectFit="cover"
                          />
                      </div>
                  ))}
              </div>
          ) : (
              <div className="bg-gray-100 rounded-lg p-8 text-center text-gray-500 mb-12">
                  <p>Tidak ada gambar galeri untuk proyek ini.</p>
              </div>
          )}

          {/* Deskripsi Proyek */}
          <div className="prose max-w-none lg:prose-lg mx-auto">
              <h2 className="text-3xl font-bold text-base-black mb-4">Deskripsi Proyek</h2>
              {renderDeskripsi(deskripsiProjek)}
          </div>
          
          <div className="text-center mt-16">
              <Link href="/portofolio" className="text-orange-primary font-semibold hover:underline">
                  ← Kembali ke Semua Portofolio
              </Link>
          </div>
        </div>
      </FadeIn>
    </div>
  );
}