import dbConnect from '@/lib/mongodb';
import Post from '@/models/Post';
import { notFound } from 'next/navigation';
import Link from 'next/link';

async function getPost(slug) {
  await dbConnect();
  const post = await Post.findOne({ slug });
  return post;
}

// PERBAIKAN ERROR PARAMS: Menggunakan 'props' lalu 'props.params.slug'
export async function generateMetadata(props) {
  const post = await getPost(props.params.slug);
  if (!post) {
    return { title: 'Artikel Tidak Ditemukan' };
  }
  return { 
    title: post.title,
    description: post.content.substring(0, 160)
  };
}

// PERBAIKAN ERROR PARAMS: Menggunakan 'props' lalu 'props.params.slug'
export default async function BlogPostPage(props) {
  const post = await getPost(props.params.slug);
  if (!post) {
    notFound();
  }

  return (
    <div className="bg-white py-20">
      <div className="container mx-auto max-w-3xl px-6">
        {/* Navigasi Breadcrumbs */}
        <div className="mb-8 text-md text-gray-600">
          <Link href="/" className="hover:text-orange-primary">Beranda</Link>
          <span className="mx-2">/</span>
          <Link href="/blog" className="hover:text-orange-primary">Blog</Link>
          <span className="mx-2">/</span>
          <span className="font-semibold text-base-black truncate max-w-xs inline-block">{post.title}</span>
        </div>

        <h1 className="text-4xl md:text-5xl font-bold text-dark-blue mb-4 leading-tight">{post.title}</h1>
        <p className="text-gray-500 mb-8">
          Dipublikasikan pada {new Date(post.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
        </p>

        {/* --- PERBAIKAN TATA LETAK PARAGRAF (TANPA PLUGIN) --- */}
        <div className="max-w-none text-base-black">
          {post.content.split('\n').map((paragraph, index) => (
            <p key={index} className="mb-6 text-lg leading-relaxed text-justify">
              {paragraph}
            </p>
          ))}
        </div>
        {/* --- AKHIR PERBAIKAN --- */}

        <div className="text-center mt-16">
            <Link href="/blog" className="text-orange-primary font-semibold hover:underline">
                ← Kembali ke Semua Artikel
            </Link>
        </div>
      </div>
    </div>
  );
}