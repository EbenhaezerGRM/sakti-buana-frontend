'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { updatePost } from '@/lib/actions';
import { useEffect, useState } from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" aria-disabled={pending} className="bg-dark-blue text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-blue-900 transition-colors disabled:bg-gray-400">
      {pending ? 'Memperbarui...' : 'Perbarui Post'}
    </button>
  );
}

export default function EditPostPage({ params }) {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [state, dispatch] = useFormState(updatePost, null);

  useEffect(() => {
    const fetchPost = async () => {
      const res = await fetch(`/api/posts/${params.id}`); // Kita akan buat API route ini
      if (!res.ok) {
        setLoading(false);
        return;
      }
      const data = await res.json();
      setPost(data.post);
      setLoading(false);
    };
    fetchPost();
  }, [params.id]);

  if (loading) return <p className="text-center py-20">Loading...</p>;
  if (!post) return notFound();

  return (
    <div className="container mx-auto py-12 px-6 max-w-3xl">
      <h1 className="text-4xl font-bold text-dark-blue mb-8">Edit Postingan</h1>
      
      <div className="bg-white p-8 rounded-xl shadow-lg">
        <form action={dispatch} className="space-y-6">
          <input type="hidden" name="id" value={post._id} />
          <div>
            <label htmlFor="title" className="block text-lg font-semibold text-base-black mb-2">Judul</label>
            <input 
              type="text" 
              id="title" 
              name="title" 
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-primary"
              defaultValue={post.title}
              required 
            />
          </div>
          <div>
            <label htmlFor="content" className="block text-lg font-semibold text-base-black mb-2">Isi Blog</label>
            <textarea 
              id="content" 
              name="content" 
              rows="10" 
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-primary"
              defaultValue={post.content}
              required
            ></textarea>
          </div>
          {state?.message && <p className="text-red-500">{state.message}</p>}
          <div className="flex gap-4 items-center">
            <SubmitButton />
            <Link href="/admin/dashboard" className="text-gray-600 hover:underline">
              Batal
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}