'use server';

import { signIn, signOut, auth } from '@/auth';
import dbConnect from './mongodb';
import User from '@/models/User';
import { AuthError } from 'next-auth';
import bcrypt from 'bcryptjs';

// --- FUNGSI OTENTIKASI ---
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
    // Wajib untuk melempar error lain agar Next.js bisa menanganinya
    throw error;
  }
}

export async function handleSignOut() {
    await signOut();
}

// --- FUNGSI MANAJEMEN ADMIN ---
export async function registerAdmin(prevState, formData) {
    const session = await auth();
    if (!session?.user) { return { message: 'Akses ditolak.' }; }

    const email = formData.get('newEmail');
    const password = formData.get('newPassword');

    if (!email || !password || password.length < 6) {
        return { message: 'Email dan Password (minimal 6 karakter) wajib diisi.' };
    }

    try {
        await dbConnect();
        const existingUser = await User.findOne({ email });
        if (existingUser) { return { message: 'Email ini sudah terdaftar.' }; }
        
        const hashedPassword = await bcrypt.hash(password, 10);
        await User.create({ email, password: hashedPassword });

        return { success: 'Admin baru berhasil dibuat!' };
    } catch (error) {
        return { message: 'Gagal membuat admin baru.' };
    }
}

export async function changePassword(prevState, formData) {
    const session = await auth();
    if (!session?.user) { return { message: 'Akses ditolak.' }; }

    const currentPassword = formData.get('currentPassword');
    const newPassword = formData.get('newPassword');

    if (!currentPassword || !newPassword || newPassword.length < 6) {
        return { message: 'Semua field wajib diisi.' };
    }

    try {
        await dbConnect();
        const user = await User.findOne({ email: session.user.email });
        if (!user) { return { message: 'User tidak ditemukan.' }; }

        const isPasswordCorrect = await bcrypt.compare(currentPassword, user.password);
        if (!isPasswordCorrect) { return { message: 'Password saat ini salah.' }; }

        const hashedNewPassword = await bcrypt.hash(newPassword, 10);
        user.password = hashedNewPassword;
        await user.save();
        
        return { success: 'Password berhasil diubah!' };
    } catch (error) {
        return { message: 'Gagal mengubah password.' };
    }
}