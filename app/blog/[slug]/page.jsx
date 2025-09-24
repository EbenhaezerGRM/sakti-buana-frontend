import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import FadeIn from '@/components/FadeIn';

async function getArticleBySlug(slug) {
    const apiUrl = process.env.STRAPI_API_URL;
    const apiToken = process.env.STRAPI_API_TOKEN;
    const fetchUrl = `${apiUrl}/api/artikels?filters[slug][$eq]=${slug}&populate=gambarUtama`;
    try {
        const res = await fetch(fetchUrl, { cache: 'no-store', headers: { 'Authorization': `Bearer ${apiToken}` } });
        if (!res.ok) return null;
        const response = await res.json();
        if (response.data.length === 0) return null;
        return response.data[0];
    } catch (error) {
        return null;
    }
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
    const article = await getArticleBySlug(slug);
    if (!article) return { title: 'Artikel Tidak Dtemukan' };
    const attrs = article.attributes || article;
    return { title: attrs.judul };
}

export default async function ArticleDetailPage({ params }) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) notFound();

  const attrs = article.attributes || article;
  const { judul, konten, penulis, publishedAt, gambarUtama } = attrs;
  const imageUrlPath = gambarUtama?.data?.attributes?.url || gambarUtama?.url;
  const fullImageUrl = imageUrlPath ? `${process.env.NEXT_PUBLIC_STRAPI_URL}${imageUrlPath}` : null;
  
  const publicationDate = new Date(publishedAt).toLocaleDateString('id-ID', {
    year: 'numeric', month: 'long', day: 'numeric'
  });

  const renderKonten = (content) => {
    if (!content || !Array.isArray(content)) return <p>Konten tidak tersedia.</p>;
    return content.map((block, index) => (
      <p key={index} className="mb-6 leading-relaxed text-lg text-gray-800">
        {block.children.map(child => child.text).join('')}
      </p>
    ));
  };

  return (
    <div className="bg-white">
      <FadeIn>
        <div className="container mx-auto max-w-4xl py-20 px-6">
          {fullImageUrl && (
            <div className="relative h-96 w-full rounded-xl overflow-hidden shadow-lg mb-8">
              <Image
                src={fullImageUrl}
                alt={judul}
                fill
                className="object-cover"
                sizes="100vw"
                priority
              />
            </div>
          )}
          <h1 className="text-4xl md:text-5xl font-bold text-dark-blue mb-4 leading-tight">{judul}</h1>
          <div className="text-gray-500 mb-8">
            <span>Ditulis oleh <strong>{penulis || 'Tim SBP'}</strong></span>
            <span className="mx-2">•</span>
            <span>Dipublikasikan pada {publicationDate}</span>
          </div>
          <div className="prose max-w-none lg:prose-xl">
              {renderKonten(konten)}
          </div>
          <div className="text-center mt-16">
              <Link href="/blog" className="text-orange-primary font-semibold hover:underline">
                  ← Kembali ke Semua Artikel
              </Link>
          </div>
        </div>
      </FadeIn>
    </div>
  );
}