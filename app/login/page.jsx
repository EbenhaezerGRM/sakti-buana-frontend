'use client';

import { useActionState } from 'react'; 
import { useFormStatus } from 'react-dom';
import { authenticate } from '@/lib/actions';

function LoginButton() {
  const { pending } = useFormStatus();
  return (
    <button 
      type="submit" 
      aria-disabled={pending}
      className="w-full bg-fire-red text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-red-800 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {pending ? 'Loading...' : 'Login'}
    </button>
  );
}

export default function LoginPage() {
  const [errorMessage, dispatch] = useActionState(authenticate, undefined); 

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-50">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-xl shadow-2xl">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-dark-blue">Admin Login</h1>
          <p className="text-gray-600">Selamat datang, silakan masuk.</p>
        </div>
        <form action={dispatch} className="space-y-6">
          <div>
            <label htmlFor="email" className="block text-lg font-semibold text-base-black mb-2">Email</label>
            <input 
              type="email" 
              id="email" 
              name="email" 
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-primary focus:border-orange-primary" 
              placeholder="admin@email.com" 
              required 
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-lg font-semibold text-base-black mb-2">Password</label>
            <input 
              type="password" 
              id="password" 
              name="password" 
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-primary focus:border-orange-primary" 
              placeholder="••••••••" 
              required 
            />
          </div>
          
          {errorMessage && (
            <div className="flex items-center gap-3 bg-red-50 p-3 rounded-lg border border-fire-red">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-fire-red flex-shrink-0" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
              <p className="text-sm font-semibold text-fire-red">{errorMessage}</p>
            </div>
          )}
          
          <LoginButton />
        </form>
      </div>
    </div>
  );
}