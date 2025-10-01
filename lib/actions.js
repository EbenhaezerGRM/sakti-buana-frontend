'use server';

import { signIn, signOut, auth } from '@/auth';
import dbConnect from './mongodb';
import Post from '@/models/Post';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { AuthError } from 'next-auth';

export async function authenticate(prevState, formData) {
  try {
    await signIn('credentials', formData);
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case 'CredentialsSignin':
          return 'Kombinasi Email dan Password salah.';
        default:
          return 'Terjadi kesalahan. Coba lagi.';
      }
    }
    throw error;
  }
}

export async function handleSignOut() {
    await signOut();
}

export async function createPost(prevState, formData) {
  const session = await auth();
  if (!session?.user) { return { message: 'Akses ditolak.' }; }

  const title = formData.get('title');
  const content = formData.get('content');

  if (!title || !content) { return { message: 'Judul dan isi tidak boleh kosong.' }; }

  const slug = title.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, '') + `-${Date.now()}`;

  try {
    await dbConnect();
    await Post.create({ title, content, slug });
  } catch (error) {
    console.error('Database Error:', error);
    return { message: 'Gagal menyimpan post ke database.' };
  }
  
  revalidatePath('/blog');
  revalidatePath('/admin/dashboard');
  redirect('/admin/dashboard');
}

export async function updatePost(prevState, formData) {
    const session = await auth();
    if (!session?.user) { return { message: 'Akses ditolak.' }; }

    const id = formData.get('id');
    const title = formData.get('title');
    const content = formData.get('content');

    if (!title || !content) { return { message: 'Judul dan isi tidak boleh kosong.' }; }
    
    try {
        await dbConnect();
        await Post.findByIdAndUpdate(id, { title, content });
    } catch (error) {
        return { message: 'Gagal memperbarui post.' };
    }

    revalidatePath('/blog');
    revalidatePath(`/admin/dashboard/edit/${id}`);
    redirect('/admin/dashboard');
}

export async function deletePost(id) {
    const session = await auth();
    if (!session?.user) { throw new Error('Akses ditolak.'); }
    
    try {
        await dbConnect();
        await Post.findByIdAndDelete(id);
    } catch (error) {
        throw new Error('Gagal menghapus post.');
    }

    revalidatePath('/blog');
    revalidatePath('/admin/dashboard');
}