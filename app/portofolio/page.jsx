import Image from 'next/image';
import Link from 'next/link';
import FadeIn from '@/components/FadeIn'; // <-- Impor komponen animasi

async function getPortofolios() {
  const apiUrl = process.env.STRAPI_API_URL;
  const apiToken = process.env.STRAPI_API_TOKEN;

  if (!apiUrl || !apiToken) { return []; }
  const fetchUrl = `${apiUrl}/api/portofolios?populate=gambarProjek`;
  
  try {
    const res = await fetch(fetchUrl, { cache: 'no-store', headers: { 'Authorization': `Bearer ${apiToken}` } });
    if (!res.ok) { throw new Error('Fetch failed'); }
    const response = await res.json();
    return response.data || [];
  
  } catch (error) {
    console.error("Error saat mengambil data portofolio:", error);
    return [];
  }
}

export default async function PortofolioPage() {
  const projects = await getPortofolios();
  // Filter di awal untuk menyederhanakan
  const validProjects = projects.filter(p => {
      const attrs = p.attributes || p;
      // Item valid jika punya slug DAN punya gambar (bukan null dan ada isinya)
      return attrs.slug && attrs.gambarProjek && attrs.gambarProjek.length > 0;
  });

  return (
    <div className="container mx-auto py-20 px-6">
      <FadeIn>
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-dark-blue mb-3">Portofolio Proyek Kami</h1>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">Bukti nyata dari kualitas dan komitmen kami dalam menyelesaikan berbagai proyek.</p>
        </div>

        {validProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {validProjects.map((project) => {
              const attrs = project.attributes || project;
              // Kita sudah pastikan gambar ada, jadi kita bisa ambil dengan aman
              const imageUrlPath = attrs.gambarProjek[0].url; 
              const fullImageUrl = `${process.env.NEXT_PUBLIC_STRAPI_URL}${imageUrlPath}`;

              return (
                <Link href={`/portofolio/${attrs.slug}`} key={project.id} className="block group">
                  <div className="bg-white rounded-xl shadow-lg overflow-hidden transform hover:-translate-y-2 transition-all duration-300 h-full flex flex-col">
                    <div className="relative h-64 w-full">
                      <Image src={fullImageUrl} alt={attrs.namaProjek || 'Gambar Proyek'} layout="fill" objectFit="cover" className="transition-transform duration-500 group-hover:scale-110"/>
                    </div>
                    <div className="p-6 flex flex-col flex-grow">
                      <p className="text-orange-primary font-semibold text-sm mb-1">{attrs.klien || 'Proyek'}</p>
                      <h3 className="text-xl font-bold text-base-black">{attrs.namaProjek || 'Nama Proyek'}</h3>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
            <div className="text-center py-16 border-2 border-dashed rounded-lg mt-8">
              <p className="text-xl text-gray-500">
                Tidak ada portofolio yang dapat ditampilkan.
              </p>
              <p className="text-md text-gray-400 mt-2">
                Pastikan portofolio di CMS sudah memiliki gambar dan terpublikasi.
              </p>
            </div>
        )}
      </FadeIn>
    </div>
  );
}