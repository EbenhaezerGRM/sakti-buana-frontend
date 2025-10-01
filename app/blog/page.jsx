import Link from 'next/link';
import dbConnect from '@/lib/mongodb';
import Post from '@/models/Post';

async function getPosts() {
  await dbConnect();
  const posts = await Post.find({}).sort({ createdAt: -1 });
  return posts;
}

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <div className="container mx-auto py-20 px-6 max-w-4xl">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-dark-blue mb-3">Blog & Artikel</h1>
        <p className="text-lg text-gray-700">Wawasan terbaru dari industri, tips, dan berita perusahaan.</p>
      </div>

      <div className="space-y-8">
        {posts.map(post => (
          <Link href={`/blog/${post.slug}`} key={post._id} className="block group">
            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
              <h2 className="text-2xl font-bold text-base-black group-hover:text-orange-primary transition-colors">{post.title}</h2>
              <p className="text-gray-600 mt-2 line-clamp-2">{post.content}</p>
              <span className="text-orange-primary font-semibold mt-4 inline-block group-hover:text-fire-red">Baca Selengkapnya →</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}