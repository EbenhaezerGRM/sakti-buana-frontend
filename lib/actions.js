'use server';

import { signIn, signOut, auth } from '@/auth';
import dbConnect from './mongodb';
import User from '@/models/User';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { AuthError } from 'next-auth';
import bcrypt from 'bcryptjs';

// --- FUNGSI OTENTIKASI ---
export async function authenticate(prevState, formData) {
  try {
    await signIn('credentials', formData);
  } catch (error) {
    if (error instanceof AuthError) {
      return 'Kombinasi Email dan Password salah.';
    }
    throw error;
  }
}

export async function handleSignOut() {
    await signOut();
}

// --- FUNGSI MANAJEMEN ADMIN BARU ---

export async function registerAdmin(prevState, formData) {
    const session = await auth();
    if (!session?.user) { return { message: 'Akses ditolak. Anda harus login.' }; }

    const email = formData.get('newEmail');
    const password = formData.get('newPassword');

    if (!email || !password || password.length < 6) {
        return { message: 'Email dan Password (minimal 6 karakter) wajib diisi.' };
    }

    try {
        await dbConnect();
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return { message: 'Email ini sudah terdaftar.' };
        }
        
        const hashedPassword = await bcrypt.hash(password, 10);
        await User.create({ email, password: hashedPassword });

        return { success: 'Admin baru berhasil dibuat!' };
    } catch (error) {
        return { message: 'Gagal membuat admin baru.' };
    }
}

export async function changePassword(prevState, formData) {
    const session = await auth();
    if (!session?.user) { return { message: 'Akses ditolak. Anda harus login.' }; }

    const currentPassword = formData.get('currentPassword');
    const newPassword = formData.get('newPassword');

    if (!currentPassword || !newPassword || newPassword.length < 6) {
        return { message: 'Semua field wajib diisi (password baru minimal 6 karakter).' };
    }

    try {
        await dbConnect();
        const user = await User.findOne({ email: session.user.email });
        if (!user) {
            return { message: 'User tidak ditemukan.' };
        }

        const isPasswordCorrect = await bcrypt.compare(currentPassword, user.password);
        if (!isPasswordCorrect) {
            return { message: 'Password saat ini salah.' };
        }

        const hashedNewPassword = await bcrypt.hash(newPassword, 10);
        user.password = hashedNewPassword;
        await user.save();
        
        return { success: 'Password berhasil diubah!' };
    } catch (error) {
        return { message: 'Gagal mengubah password.' };
    }
}