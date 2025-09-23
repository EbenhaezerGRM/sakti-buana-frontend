import Image from 'next/image';
import Link from 'next/link';
import FadeIn from '@/components/FadeIn';

const CheckIcon = () => (
    <svg className="w-6 h-6 text-orange-primary mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
);

export default function TentangPage() {
  return (
    <div className="bg-white">
      <FadeIn>
        <section className="bg-slate-50 py-20">
          <div className="container mx-auto text-center px-6">
            <h1 className="text-4xl md:text-5xl font-bold text-dark-blue mb-3">Tentang Sakti Buana Perkasa</h1>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              General Kontraktor, Supplier Mekanikal & Elektrikal, Fire Protection Engineering, Spare Parts, Refilling APAR, Generator Set, Hydrant.
            </p>
          </div>
        </section>

        <section className="container mx-auto py-20 px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative w-full h-80 rounded-xl overflow-hidden shadow-2xl">
              {/* <Image 
                src="/path/to/your/image.jpg" 
                alt="Tim Sakti Buana Perkasa"
                layout="fill"
                objectFit="cover"
              /> */}
            </div>
            <div>
              <h2 className="text-3xl font-bold text-dark-blue mb-4">Visi & Misi Kami</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-base-black mb-2">Visi</h3>
                  <p className="text-gray-600 leading-relaxed">Menjadi perusahaan penyedia solusi fire & safety, keamanan, dan teknologi yang terpercaya, berwibawa, dan unggul, serta berkomitmen melindungi manusia, aset, dan lingkungan dengan standar nasional maupun internasional.</p>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-base-black mb-2">Misi</h3>
                  <ul className="space-y-3 text-gray-600">
                    <li className="flex items-start"><CheckIcon />Menyediakan produk dan layanan fire & safety yang berkualitas tinggi sesuai standar K3, nasional, dan internasional.</li>
                    <li className="flex items-start"><CheckIcon />Mendukung kelancaran operasional perusahaan melalui solusi electrical, mechanical, dan IT infrastructure yang handal.</li>
                    <li className="flex items-start"><CheckIcon />Mengutamakan keselamatan, keamanan, dan keandalan dalam setiap pekerjaan untuk membangun kepercayaan pelanggan.</li>
                    <li className="flex items-start"><CheckIcon />Mendorong inovasi dan pemanfaatan teknologi demi menghadirkan sistem yang efisien, modern, dan berkelanjutan.</li>
                    <li className="flex items-start"><CheckIcon />Menumbuhkan budaya kerja yang profesional, disiplin, dan berintegritas dalam seluruh lini perusahaan.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-slate-50">
            <div className="container mx-auto py-20 px-6 text-center">
                <h2 className="text-3xl font-bold text-dark-blue mb-4">Siap Memulai Proyek Anda?</h2>
                <p className="text-lg text-gray-700 max-w-2xl mx-auto mb-8">
                  Diskusikan kebutuhan Anda dengan tim ahli kami untuk menemukan solusi terbaik bagi bisnis Anda.
                </p>
                <Link href="/hubungi-kami" className="inline-block bg-fire-red text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-red-800 transition-all duration-300 transform hover:scale-105 shadow-xl">
                  Hubungi Kami Sekarang
                </Link>
            </div>
        </section>
      </FadeIn>
    </div>
  );
}