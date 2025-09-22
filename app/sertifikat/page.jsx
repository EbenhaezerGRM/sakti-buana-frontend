import Image from 'next/image';
import FadeIn from '@/components/FadeIn'; // <-- Impor komponen animasi

async function getSertifikasis() {
  const apiUrl = process.env.STRAPI_API_URL;
  const apiToken = process.env.STRAPI_API_TOKEN;

  if (!apiUrl || !apiToken) { return []; }
  // Mengambil data sertifikasi dan gambar terkait (`gambarSertifikat`)
  const fetchUrl = `${apiUrl}/api/sertifikasis?populate=gambarSertifikat`;
  
  try {
    const res = await fetch(fetchUrl, { 
      cache: 'no-store',
      headers: { 'Authorization': `Bearer ${apiToken}` }
    });
    if (!res.ok) { throw new Error('Fetch failed'); }
    const response = await res.json();
    return response.data || [];
  
  } catch (error) {
    console.error("Error saat mengambil data sertifikasi:", error);
    return [];
  }
}

export default async function SertifikatPage() {
  const certificates = await getSertifikasis();

  return (
    <div className="container mx-auto py-20 px-6">
      <FadeIn>
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-dark-blue mb-3">Sertifikasi & Akreditasi</h1>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">Pengakuan atas komitmen kami terhadap kualitas dan standar internasional.</p>
        </div>

        {certificates.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
            {certificates.map((cert) => {
              const attrs = cert.attributes || cert;
              const imageUrlPath = attrs.gambarSertifikat?.data?.attributes?.url || attrs.gambarSertifikat?.url;
              
              if (!imageUrlPath) return null;

              const fullImageUrl = `${process.env.NEXT_PUBLIC_STRAPI_URL}${imageUrlPath}`;

              return (
                <div key={cert.id} className="bg-white p-6 rounded-xl shadow-lg text-center w-full max-w-sm transform hover:-translate-y-2 transition-all duration-300">
                  <div className="relative h-96 w-full mb-4 bg-gray-200 rounded-md overflow-hidden">
                    <Image src={fullImageUrl} alt={attrs.namaSertifikat || 'Gambar Sertifikat'} layout="fill" objectFit="contain" className="p-2"/>
                  </div>
                  {/* Ganti 'namaSertifikat' jika nama field berbeda */}
                  <h3 className="text-xl font-bold text-base-black">{attrs.namaSertifikat || 'Nama Sertifikat'}</h3>
                  <h3 className="text-md text-base-black">Penerbit: {attrs.penerbit || 'Nama Penerbit'}</h3>
                </div>
              );
            })}
          </div>
        ) : (
        <div className="text-center py-16 border-2 border-dashed rounded-lg mt-8">
          <p className="text-xl text-gray-500">
            Tidak ada sertifikasi yang dapat ditampilkan.
          </p>
          <p className="text-md text-gray-400 mt-2">
            Pastikan sertifikasi di CMS sudah memiliki gambar dan terpublikasi.
          </p>
          </div>
        )}
      </FadeIn>
    </div>
  );
}