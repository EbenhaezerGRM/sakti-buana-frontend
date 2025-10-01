import Image from 'next/image';
import FadeIn from '@/components/FadeIn';

export const metadata = {
  title: 'Sertifikasi & Akreditasi - PT Sakti Buana Perkasa',
  description: 'Lihat sertifikasi dan akreditasi yang dimiliki oleh PT Sakti Buana Perkasa sebagai bukti komitmen kami terhadap standar kualitas internasional.',
};

const staticCertificates = [
  { 
    id: 1,
    namaSertifikat: 'ISO 9001:2015', 
    penerbit: 'Badan Sertifikasi Internasional',
    imageUrl: '/images/iso-9001.jpg' 
  },
  { 
    id: 2,
    namaSertifikat: 'Sertifikasi Keselamatan Kerja (K3)',
    penerbit: 'Kementerian Ketenagakerjaan RI', 
    imageUrl: '/images/sertifikat-k3.jpg'
  },
  { 
    id: 3,
    namaSertifikat: 'Kompetensi Tenaga Ahli Elektrikal', 
    penerbit: 'Asosiasi Profesional Elektrikal Indonesia',
    imageUrl: '/images/sertifikat-kompetensi.jpg'
  },
];

export default function SertifikatPage() {
  return (
    <div className="bg-slate-50">
      <div className="container mx-auto py-20 px-6">
        <FadeIn>
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-dark-blue mb-3">Sertifikasi & Akreditasi</h1>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">Bukti nyata komitmen kami dalam memenuhi standar kualitas nasional dan internasional.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
            {staticCertificates.map((cert) => (
              <div key={cert.id} className="bg-white p-6 rounded-xl shadow-lg text-center w-full max-w-sm transform hover:-translate-y-2 transition-all duration-300">
                <div className="relative h-96 w-full mb-4 bg-gray-100 rounded-md overflow-hidden">
                  <Image
                    src={cert.imageUrl}
                    alt={cert.namaSertifikat}
                    fill
                    className="object-contain p-4"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
                <h3 className="text-xl font-bold text-base-black">{cert.namaSertifikat}</h3>
                <p className="text-sm text-gray-500 mt-1">{cert.penerbit}</p>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </div>
  );
}