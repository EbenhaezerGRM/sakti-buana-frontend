import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

const staticProjects = [
  {
    id: 1,
    namaProjek: 'Proyek Komponen Otomotif Presisi',
    slug: 'proyek-komponen-otomotif',
    klien: 'PT Otomotif Jaya',
    imageUrl: '/images/proyek-a.jpg',
    gallery: ['/images/proyek-a-detail1.jpg', '/images/proyek-a-detail2.jpg'],
    deskripsiLengkap: 'Pembuatan komponen mesin presisi tinggi untuk salah satu manufaktur otomotif terkemuka di Indonesia. Proyek ini melibatkan penggunaan mesin CNC 5-axis untuk mencapai toleransi di bawah 5 mikron, memenuhi standar kualitas internasional yang ketat.'
  },
  {
    id: 2,
    namaProjek: 'Instalasi Panel Listrik Gedung Bertingkat',
    slug: 'instalasi-panel-listrik',
    klien: 'Gedung Perkantoran ABC',
    imageUrl: '/images/proyek-b.jpg',
    gallery: ['/images/proyek-b-detail1.jpg', '/images/proyek-b-detail2.jpg'],
    deskripsiLengkap: 'Instalasi lengkap sistem panel distribusi listrik untuk gedung perkantoran 20 lantai. Proyek mencakup desain, perakitan panel LVMDP & SDP, serta instalasi di lokasi untuk memastikan distribusi daya yang aman, andal, dan efisien.'
  },
  {
    id: 3,
    namaProjek: 'Sistem Fire Protection Pabrik',
    slug: 'sistem-fire-protection-pabrik',
    klien: 'PT Manufaktur Aman',
    imageUrl: '/images/proyek-c.jpg',
    gallery: ['/images/proyek-c-detail1.jpg', '/images/proyek-c-detail2.jpg'],
    deskripsiLengkap: 'Implementasi sistem fire protection terintegrasi untuk fasilitas pabrik seluas 5 hektar. Sistem mencakup pompa hydrant elektrik dan diesel, jaringan pipa, serta sistem sprinkler otomatis yang dirancang untuk proteksi maksimal.'
  },
];

function getPortfolioBySlug(slug) {
  return staticProjects.find(p => p.slug === slug);
}

export async function generateMetadata({ params }) {
  const project = getPortfolioBySlug(params.slug);
  if (!project) {
    return { title: 'Proyek Tidak Ditemukan' };
  }
  return {
    title: project.namaProjek,
    description: project.deskripsiLengkap.substring(0, 160)
  };
}

export default function PortfolioDetailPage({ params }) {
  const project = getPortfolioBySlug(params.slug);

  if (!project) {
    notFound();
  }

  const { namaProjek, klien, deskripsiLengkap, gallery } = project;

  return (
    <div className="bg-white py-20 px-6">
      <div className="container mx-auto max-w-5xl">
        <div className="mb-8 text-md text-gray-600">
          <Link href="/" className="hover:text-orange-primary">Beranda</Link>
          <span className="mx-2">/</span>
          <Link href="/portofolio" className="hover:text-orange-primary">Portofolio</Link>
          <span className="mx-2">/</span>
          <span className="font-semibold text-base-black">{namaProjek}</span>
        </div>
        
        <div className="text-center mb-12">
            <p className="text-orange-primary font-semibold">Klien: {klien}</p>
            <h1 className="text-4xl md:text-5xl font-bold text-dark-blue mt-2">{namaProjek}</h1>
        </div>

        {/* Galeri Gambar */}
        {gallery && gallery.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
            {gallery.map((imgSrc, index) => (
              <div key={index} className="relative h-80 w-full shadow-lg rounded-lg overflow-hidden">
                <Image
                  src={imgSrc}
                  alt={`Gambar galeri proyek ${namaProjek} #${index + 1}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        )}

        {/* Deskripsi Proyek */}
        <div className="prose max-w-none lg:prose-lg mx-auto">
          <h2 className="text-3xl font-bold text-base-black mb-4">Detail Proyek</h2>
          <p className="text-gray-700 leading-relaxed">{deskripsiLengkap}</p>
        </div>
        
        <div className="text-center mt-16">
            <Link href="/portofolio" className="text-orange-primary font-semibold hover:underline">
                ← Kembali ke Semua Portofolio
            </Link>
        </div>
      </div>
    </div>
  );
}