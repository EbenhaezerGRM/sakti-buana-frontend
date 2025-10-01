'use client';

import { useActionState } from 'react'; // <-- UBAH DI SINI
import { useFormStatus } from 'react-dom';
import { createPost, handleSignOut } from '@/lib/actions';
import { useEffect, useState } from 'react';
import Link from 'next/link';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" aria-disabled={pending} className="bg-dark-blue text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-blue-900 transition-colors disabled:bg-gray-400">
      {pending ? 'Menyimpan...' : 'Publikasikan Post'}
    </button>
  );
}

// Komponen baru untuk daftar post
function PostList() {
    const [posts, setPosts] = useState([]);

    // Fungsi untuk mengambil posts, dibungkus agar bisa dipanggil ulang
    const fetchPosts = async () => {
        const res = await fetch('/api/posts');
        const data = await res.json();
        setPosts(data.posts);
    };

    useEffect(() => {
        fetchPosts();
    }, []);

    const handleDelete = async (id) => {
        if (confirm('Anda yakin ingin menghapus post ini?')) {
            await deletePost(id);
            fetchPosts(); // Panggil ulang untuk refresh daftar post
        }
    };
    
    if (posts.length === 0) {
        return <p className="text-center text-gray-500 mt-8">Belum ada postingan.</p>;
    }

    return (
        <div className="mt-12">
            <h2 className="text-2xl font-bold text-base-black mb-6">Daftar Postingan</h2>
            <div className="space-y-4">
                {posts.map(post => (
                    <div key={post._id} className="bg-slate-50 p-4 rounded-lg flex justify-between items-center">
                        <span className="font-semibold">{post.title}</span>
                        <div className="space-x-2">
                            <Link href={`/admin/dashboard/edit/${post._id}`} className="bg-orange-primary text-white text-sm font-bold py-1 px-3 rounded hover:bg-orange-600">
                                Edit
                            </Link>
                            <button onClick={() => handleDelete(post._id)} className="bg-fire-red text-white text-sm font-bold py-1 px-3 rounded hover:bg-red-800">
                                Hapus
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default function AdminDashboardPage() {
  const [state, dispatch] = useActionState(createPost, null); // <-- UBAH DI SINI

  return (
    <div className="container mx-auto py-12 px-6 max-w-4xl">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold text-dark-blue">Admin Dashboard</h1>
        <form action={handleSignOut}>
          <button type="submit" className="bg-gray-200 text-base-black font-semibold py-2 px-4 rounded-lg hover:bg-gray-300">
            Logout
          </button>
        </form>
      </div>

      <div className="bg-white p-8 rounded-xl shadow-lg mb-12">
        <h2 className="text-2xl font-bold text-base-black mb-6">Buat Postingan Blog Baru</h2>
        <form action={dispatch} className="space-y-6">
          <div>
            <label htmlFor="title" className="block text-lg font-semibold text-base-black mb-2">Judul</label>
            <input type="text" id="title" name="title" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-primary" required />
          </div>
          <div>
            <label htmlFor="content" className="block text-lg font-semibold text-base-black mb-2">Isi Blog</label>
            <textarea id="content" name="content" rows="10" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-primary" required></textarea>
          </div>
          {state?.message && <p className="text-red-500">{state.message}</p>}
          <SubmitButton />
        </form>
      </div>

      <PostList />
    </div>
  );
}