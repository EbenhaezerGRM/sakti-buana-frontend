import Image from 'next/image';
import Link from 'next/link';
import FadeIn from '@/components/FadeIn'; 

export const metadata = {
  title: 'Portofolio Proyek - PT Sakti Buana Perkasa',
  description: 'Lihat berbagai proyek sukses yang telah kami kerjakan di berbagai bidang industri, menunjukkan komitmen kami pada kualitas dan keunggulan.',
};

const staticProjects = [
  {
    id: 1,
    namaProjek: 'Proyek Komponen Otomotif Presisi',
    slug: 'proyek-komponen-otomotif',
    klien: 'PT Otomotif Jaya',
    imageUrl: '/images/proyek-a.jpg',
    deskripsiLengkap: 'Pembuatan komponen mesin presisi tinggi untuk salah satu manufaktur otomotif terkemuka di Indonesia, memenuhi standar kualitas internasional.'
  },
  {
    id: 2,
    namaProjek: 'Instalasi Panel Listrik Gedung Bertingkat',
    slug: 'instalasi-panel-listrik',
    klien: 'Gedung Perkantoran ABC',
    imageUrl: '/images/proyek-b.jpg',
    deskripsiLengkap: 'Instalasi lengkap sistem panel distribusi listrik untuk gedung perkantoran 20 lantai, memastikan distribusi daya yang aman dan efisien.'
  },
  {
    id: 3,
    namaProjek: 'Sistem Fire Protection Pabrik',
    slug: 'sistem-fire-protection-pabrik',
    klien: 'PT Manufaktur Aman',
    imageUrl: '/images/proyek-c.jpg',
    deskripsiLengkap: 'Implementasi sistem fire protection terintegrasi, termasuk pompa hydrant dan sistem sprinkler, untuk fasilitas pabrik seluas 5 hektar.'
  },
];

export default function PortofolioPage() {
  return (
    <div className="bg-slate-50">
      <div className="container mx-auto py-20 px-6">
        <FadeIn>
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-dark-blue mb-3">Portofolio Proyek Kami</h1>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">Bukti nyata dari kualitas dan komitmen kami dalam menyelesaikan berbagai proyek.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {staticProjects.map((project) => (
              <Link href={`/portofolio/${project.slug}`} key={project.id} className="block group">
                <div className="bg-white rounded-xl shadow-lg overflow-hidden transform hover:-translate-y-2 transition-all duration-300 h-full flex flex-col">
                  <div className="relative h-64 w-full">
                    <Image
                      src={project.imageUrl}
                      alt={project.namaProjek}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <p className="text-orange-primary font-semibold text-sm mb-1">{project.klien}</p>
                    <h3 className="text-xl font-bold text-base-black">{project.namaProjek}</h3>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </FadeIn>
      </div>
    </div>
  );
}