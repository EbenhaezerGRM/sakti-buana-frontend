import FadeIn from '@/components/FadeIn';

export const metadata = {
  title: 'Layanan Profesional - PT Sakti Buana Perkasa',
  description: 'Jelajahi layanan profesional kami di bidang mekanikal, elektrikal, dan fire protection yang dirancang untuk keunggulan operasional bisnis Anda.',
};

const ServiceIcon = () => (
  <div className="bg-orange-primary/10 p-3 rounded-full mb-4 inline-block">
    <svg className="w-8 h-8 text-orange-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
  </div>
);

const staticServices = [
  { 
    id: 1,
    namaLayanan: 'Manufaktur Presisi', 
    deskripsiSingkat: 'Layanan manufaktur dengan mesin CNC canggih untuk hasil yang akurat, konsisten, dan memenuhi spesifikasi teknis yang ketat.' 
  },
  { 
    id: 2,
    namaLayanan: 'Konsultasi Teknik', 
    deskripsiSingkat: 'Tim ahli kami siap membantu dalam perencanaan, desain, dan optimalisasi proyek industri Anda untuk mencapai efisiensi maksimal.' 
  },
  { 
    id: 3,
    namaLayanan: 'Instalasi & Perawatan', 
    deskripsiSingkat: 'Menyediakan jasa instalasi profesional serta perawatan preventif untuk menjaga semua mesin dan peralatan industri Anda.' 
  },
];

export default function LayananPage() {
  return (
    <div className="bg-slate-50">
      <div className="container mx-auto py-20 px-6">
        <FadeIn>
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-dark-blue mb-3">Layanan Profesional Kami</h1>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">Layanan andal yang dirancang untuk melindungi, mendukung, dan memperkuat bisnis Anda.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {staticServices.map((service) => (
              <div key={service.id} className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-t-4 border-orange-primary">
                <ServiceIcon />
                <h3 className="text-2xl font-bold text-base-black mb-4">{service.namaLayanan}</h3>
                <p className="text-gray-600 leading-relaxed">{service.deskripsiSingkat}</p>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </div>
  );
}