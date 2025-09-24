import Link from 'next/link';
import Image from 'next/image';
import FadeIn from '@/components/FadeIn'; 

async function getArticles() {
  const apiUrl = process.env.STRAPI_API_URL;
  const apiToken = process.env.STRAPI_API_TOKEN;
  if (!apiUrl || !apiToken) { return []; }
  const fetchUrl = `${apiUrl}/api/artikels?populate=gambarUtama&sort=publishedAt:desc`;
  
  try {
    const res = await fetch(fetchUrl, { cache: 'no-store', headers: { 'Authorization': `Bearer ${apiToken}` } });
    if (!res.ok) { throw new Error('Fetch articles failed'); }
    const response = await res.json();
    return response.data || [];
  } catch (error) {
    console.error("Error fetching articles:", error);
    return [];
  }
}

export default async function BlogPage() {
  const articles = await getArticles();

  return (
    <div className="container mx-auto py-20 px-6">
      <FadeIn>
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-dark-blue mb-3">Blog & Artikel</h1>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">Wawasan terbaru dari industri, tips, dan berita perusahaan.</p>
        </div>
      </FadeIn>
      
      {articles.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article) => {
            const attrs = article.attributes || article;
            const imageUrlPath = attrs.gambarUtama?.data?.attributes?.url || attrs.gambarUtama?.url;
            if (!imageUrlPath || !attrs.slug) return null;
            const fullImageUrl = `${process.env.NEXT_PUBLIC_STRAPI_URL}${imageUrlPath}`;

            return (
              <Link href={`/blog/${attrs.slug}`} key={article.id} className="group block">
                <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 h-full flex flex-col">
                  <div className="relative h-64 w-full overflow-hidden rounded-t-xl">
                    <Image
                      src={fullImageUrl}
                      alt={attrs.judul}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      priority
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-xl font-bold text-base-black mb-2 flex-grow">{attrs.judul}</h3>
                    <span className="text-sm text-gray-500">Oleh {attrs.penulis || 'Tim SBP'}</span>
                    <span className="text-orange-primary font-bold mt-4 group-hover:text-fire-red transition-colors">
                      Baca Selengkapnya →
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-16 border-2 border-dashed rounded-lg mt-8">
          <p className="text-xl text-gray-500">
            Tidak ada blog yang dapat ditampilkan.
          </p>
          <p className="text-md text-gray-400 mt-2">
            Pastikan blog di CMS sudah terpublikasi.
          </p>
          </div>
      )}
    </div>
  );
}