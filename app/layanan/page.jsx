import FadeIn from '@/components/FadeIn'; // <-- Impor komponen animasi

async function getLayanans() {
  const apiUrl = process.env.STRAPI_API_URL;
  const apiToken = process.env.STRAPI_API_TOKEN;

  if (!apiUrl || !apiToken) { return []; }
  const fetchUrl = `${apiUrl}/api/layanans`; 
  
  try {
    const res = await fetch(fetchUrl, { 
      cache: 'no-store',
      headers: { 'Authorization': `Bearer ${apiToken}` }
    });
    if (!res.ok) { throw new Error('Fetch failed'); }
    const response = await res.json();
    return response.data || [];
  
  } catch (error) {
    console.error("Error saat mengambil data layanan:", error);
    return [];
  }
}

// Ikon sederhana sebagai placeholder
const ServiceIcon = () => (
  <div className="bg-orange-primary/10 p-3 rounded-full mb-4 inline-block">
    <svg className="w-8 h-8 text-orange-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
  </div>
);

export default async function LayananPage() {
  const services = await getLayanans();

  return (
    <div className="container mx-auto py-20 px-6">
      <FadeIn>
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-dark-blue mb-3">Layanan Profesional Kami</h1>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">Komitmen kami untuk memberikan keunggulan dan solusi terbaik di setiap aspek.</p>
        </div>

      
      {services.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service) => {
            // Logika cerdas untuk menangani struktur data flat/standar
            const attrs = service.attributes || service;
            return (
              <div key={service.id} className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-t-4 border-orange-primary">
                <ServiceIcon />
                {/* Menggunakan nama field dari JSON Anda: 'namaLayanan' dan 'deskripsiSingkat' */}
                <h3 className="text-2xl font-bold text-base-black mb-4">{attrs.namaLayanan || 'Judul Layanan'}</h3>
                <p className="text-gray-600 leading-relaxed">{attrs.deskripsiSingkat || 'Deskripsi layanan tidak tersedia.'}</p>
              </div>
            );
          })}
        </div>
      ) : (
            <div className="text-center py-16 border-2 border-dashed rounded-lg mt-8">
              <p className="text-xl text-gray-500">
                Tidak ada layanan yang dapat ditampilkan.
              </p>
              <p className="text-md text-gray-400 mt-2">
                Pastikan layanan di CMS sudah memiliki gambar dan terpublikasi.
              </p>
            </div>
          )}
            </FadeIn>
    </div>
  );
}