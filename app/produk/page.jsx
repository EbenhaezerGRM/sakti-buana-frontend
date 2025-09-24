import Link from 'next/link';
import Image from 'next/image';
import FadeIn from '@/components/FadeIn'; 

export const metadata = {
  title: 'Produk Unggulan - PT Sakti Buana Perkasa',
  description:
    'Temukan produk unggulan dari PT Sakti Buana Perkasa. Produk andal untuk mekanikal, elektrikal, dan fire protection dengan kualitas terbaik.',
  alternates: {
    canonical: 'https://www.saktibuanaperkasa.com/produk',
  },
  openGraph: {
    title: 'Produk Unggulan - PT Sakti Buana Perkasa',
    description:
      'Produk mekanikal, elektrikal, dan fire protection terbaik untuk mendukung bisnis Anda.',
    url: 'https://www.saktibuanaperkasa.com/produk',
    siteName: 'PT Sakti Buana Perkasa',
    images: [
      {
        url: 'https://www.saktibuanaperkasa.com/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Produk PT Sakti Buana Perkasa',
      },
    ],
    type: 'website',
  },
};

async function getProducts() {
  const apiUrl = process.env.STRAPI_API_URL;
  const apiToken = process.env.STRAPI_API_TOKEN;

  if (!apiUrl || !apiToken) {
    console.error('Environment variables STRAPI_API_URL atau STRAPI_API_TOKEN belum diatur.');
    return [];
  }

  const fetchUrl = `${apiUrl}/api/produks?populate=gambarProduk`;

  try {
    const res = await fetch(fetchUrl, { 
      cache: 'no-store',
      headers: { 'Authorization': `Bearer ${apiToken}` }
    });

    if (!res.ok) {
      throw new Error(`Gagal mengambil data produk: ${res.status} ${res.statusText}`);
    }

    const response = await res.json();
    return response.data || [];
  } catch (error) {
    console.error("Error saat mengambil data produk:", error);
    return [];
  }
}

export default async function ProdukPage() {
  const products = await getProducts();
  const validProducts = products.filter(p => ((p.attributes || p).gambarProduk?.data?.attributes?.url || (p.attributes || p).gambarProduk?.url));

  const productListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Daftar Produk PT Sakti Buana Perkasa",
    itemListElement: validProducts.map((product, index) => {
      const attrs = product.attributes || product;
      return {
        "@type": "Product",
        position: index + 1,
        name: attrs.namaProduk,
        url: `https://www.saktibuanaperkasa.com/produk/${attrs.slug}`,
      };
    }),
  };

  return (
    <div className="bg-slate-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productListSchema) }}
      />

      <FadeIn>
        <div className="container mx-auto py-20 px-6">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-dark-blue mb-3">
              Produk Unggulan Kami
            </h1>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              Produk andal yang dirancang untuk melindungi, mendukung, dan memperkuat bisnis Anda.
            </p>
          </div>
          
          {validProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
              {validProducts.map((product) => {
                const attrs = product.attributes || product;
                const imageUrlPath = attrs.gambarProduk?.data?.attributes?.url || attrs.gambarProduk?.url;
                const { namaProduk, slug } = attrs;
                const fullImageUrl = `${process.env.NEXT_PUBLIC_STRAPI_URL}${imageUrlPath}`;

                return (
                  <Link href={`/produk/${slug}`} key={product.id} className="group block">
                    <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 ease-in-out flex flex-col h-full transform hover:-translate-y-2 border-b-4 border-transparent group-hover:border-orange-primary">
                      <div className="relative h-64 w-full overflow-hidden">
                        <Image
                          src={fullImageUrl}
                          alt={`Gambar dari ${namaProduk}`}
                          fill
                          sizes="(max-width: 768px) 100vw,
                                (max-width: 1200px) 50vw,
                                33vw"
                          className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
                          priority
                        />
                      </div>
                      <div className="p-6 flex-grow flex flex-col">
                        <h3 className="text-xl font-bold text-base-black flex-grow" title={namaProduk}>
                          {namaProduk}
                        </h3>
                        <div className="mt-4">
                          <span className="text-orange-primary font-bold text-lg group-hover:text-fire-red transition-colors duration-300">
                            Lihat Detail →
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-16 border-2 border-dashed rounded-lg mt-8">
              <p className="text-xl text-gray-500">
                Tidak ada produk yang dapat ditampilkan.
              </p>
              <p className="text-md text-gray-400 mt-2">
                Pastikan produk di CMS sudah terpublikasi.
              </p>
            </div>
          )}
        </div>
      </FadeIn>
    </div>
  );
}