'use client';

import { useActionState, useRef } from 'react'; // <-- PERBAIKAN DI SINI
import { useFormStatus } from 'react-dom';
import { registerAdmin, changePassword, handleSignOut } from '@/lib/actions';

// Tombol Submit Universal
function SubmitButton({ text, pendingText }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" aria-disabled={pending} className="bg-dark-blue text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-900 transition-colors disabled:bg-gray-400">
      {pending ? pendingText : text}
    </button>
  );
}

// Komponen Form untuk Registrasi
function RegisterForm() {
    const [state, dispatch] = useActionState(registerAdmin, null);
    const formRef = useRef(null);

    // Reset form jika berhasil
    if (state?.success) {
        formRef.current?.reset();
    }
    
    return (
        <form ref={formRef} action={dispatch} className="space-y-4">
            <h2 className="text-2xl font-bold text-base-black mb-4 border-b pb-2">Registrasi Admin Baru</h2>
            <div>
                <label htmlFor="newEmail" className="block text-lg font-semibold text-base-black mb-2">Email Admin Baru</label>
                <input type="email" id="newEmail" name="newEmail" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-primary" required />
            </div>
            <div>
                <label htmlFor="newPassword" className="block text-lg font-semibold text-base-black mb-2">Password Admin Baru</label>
                <input type="password" id="newPassword" name="newPassword" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-primary" required minLength="6" />
            </div>
            {state?.message && <p className="text-red-500 text-sm">{state.message}</p>}
            {state?.success && <p className="text-green-600 text-sm font-semibold">{state.success}</p>}
            <SubmitButton text="Buat Admin" pendingText="Membuat..." />
        </form>
    );
}

// Komponen Form untuk Ganti Password
function ChangePasswordForm() {
    const [state, dispatch] = useActionState(changePassword, null);
    const formRef = useRef(null);

    // Reset form jika berhasil
    if (state?.success) {
        formRef.current?.reset();
    }
    
    return (
        <form ref={formRef} action={dispatch} className="space-y-4">
            <h2 className="text-2xl font-bold text-base-black mb-4 border-b pb-2">Ganti Password Anda</h2>
            <div>
                <label htmlFor="currentPassword" className="block text-lg font-semibold text-base-black mb-2">Password Saat Ini</label>
                <input type="password" id="currentPassword" name="currentPassword" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-primary" required />
            </div>
            <div>
                <label htmlFor="newPasswordChange" className="block text-lg font-semibold text-base-black mb-2">Password Baru</label>
                <input type="password" id="newPasswordChange" name="newPassword" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-primary" required minLength="6" />
            </div>
            {state?.message && <p className="text-red-500 text-sm">{state.message}</p>}
            {state?.success && <p className="text-green-600 text-sm font-semibold">{state.success}</p>}
            <SubmitButton text="Ubah Password" pendingText="Mengubah..." />
        </form>
    );
}

// Halaman Admin Utama
export default function AdminPage() {
  return (
    <div className="container mx-auto py-12 px-6 max-w-4xl">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold text-dark-blue">Panel Admin</h1>
        <form action={handleSignOut}>
          <button type="submit" className="bg-gray-200 text-base-black font-semibold py-2 px-4 rounded-lg hover:bg-gray-300">
            Logout
          </button>
        </form>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="bg-white p-8 rounded-xl shadow-lg">
          <RegisterForm />
        </div>
        <div className="bg-white p-8 rounded-xl shadow-lg">
          <ChangePasswordForm />
        </div>
      </div>
    </div>
  );
}