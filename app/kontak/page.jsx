import FadeIn from '@/components/FadeIn';

const Icon = ({ path }) => (
  <div className="bg-orange-primary/10 p-3 rounded-full flex-shrink-0">
    <svg className="w-6 h-6 text-orange-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={path} />
    </svg>
  </div>
);

export default function HubungiKamiPage() {
  return (
    <div className="container mx-auto py-20 px-6 max-w-3xl">
      <FadeIn>
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-dark-blue mb-3">Mari Terhubung</h1>
          <p className="text-lg text-gray-700">Kami siap membantu Anda. Cara tercepat untuk menghubungi kami adalah melalui WhatsApp.</p>
        </div>

        <div className="bg-white p-8 md:p-10 rounded-xl shadow-2xl space-y-8">
          <a 
            href="https://wa.link/amog63" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-full text-center block bg-fire-red text-white font-bold text-xl py-4 px-6 rounded-lg hover:bg-red-800 transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Chat Langsung di WhatsApp
          </a>

          <div className="text-center text-gray-500">
            <p>atau hubungi kami melalui:</p>
          </div>

          <div className="space-y-6">
            
            <div className="flex items-center gap-4">
              <Icon path="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              <div>
                <h3 className="font-semibold text-lg text-base-black">WhatsApp / Telepon</h3>
                <a href="tel:081180001724" className="text-gray-600 hover:text-orange-primary hover:underline transition-colors">
                  081180001724
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Icon path="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              <div>
                <h3 className="font-semibold text-lg text-base-black">Email</h3>
                <a href="mailto:ptsaktibuanaperkasa@gmail.com" className="text-gray-600 hover:text-orange-primary hover:underline transition-colors">
                  ptsaktibuanaperkasa@gmail.com
                </a>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <Icon path="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              <div>
                <h3 className="font-semibold text-lg text-base-black">Alamat Perusahaan</h3>
                <p className="text-gray-600">Graha Tabayama Jl. Jenderal Ahmad Yani No. 75, Lantai 4, Unit 4 Kelurahan Marga Jaya, Kecamatan Bekasi Selatan Kota Bekasi,<br/>Jawa Barat 17141 Indonesia.</p>
              </div>
            </div>

          </div>
        </div>
      </FadeIn>
    </div>
  );
}