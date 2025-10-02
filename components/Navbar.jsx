'use client'; 

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { href: '/', label: 'Beranda' },
    { href: '/produk', label: 'Produk' },
    { href: '/layanan', label: 'Layanan' },
    { href: '/portofolio', label: 'Portofolio' },
    { href: '/sertifikasi', label: 'Sertifikasi' },
    { href: '/about', label: 'Tentang' },
    // { href: '/blog', label: 'Blog' }
  ];

  return (
    <>
      <header className="bg-base-black/95 text-white sticky top-0 z-50 shadow-lg backdrop-blur-sm border-b border-gray-800">
        <div className="container mx-auto flex justify-between items-center p-4">
          <Link href="/" className="text-2xl font-bold text-orange-primary hover:text-orange-300 transition-colors">
            <img 
              src="/images/logo.png" 
              alt="PT Sakti Buana Perkasa" 
              className="h-12 w-auto"
            />
          </Link>

          <nav className="hidden md:flex items-center space-x-7">
            <ul className="flex items-center space-x-7">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={`font-semibold transition-colors ${pathname === link.href ? 'text-orange-primary' : 'hover:text-orange-primary'}`}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/kontak" className="bg-fire-red text-white font-bold py-2 px-5 rounded-lg hover:bg-red-800 transition-all duration-300 transform hover:scale-105">
              Hubungi Kami
            </Link>
          </nav>

          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(true)} className="text-white focus:outline-none">
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
            </button>
          </div>
        </div>
      </header>

      <div className={`fixed inset-0 bg-base-black/95 backdrop-blur-sm z-50 transform transition-transform duration-300 ease-in-out ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'} md:hidden`}>
        <div className="flex justify-end p-5">
          <button onClick={() => setIsMenuOpen(false)} className="text-white">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
        </div>
        <nav className="flex flex-col items-center justify-center h-full -mt-16">
          <ul className="text-center space-y-8 text-white">
            {[...navLinks, { href: '/kontak', label: 'Hubungi Kami' }].map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={`text-3xl font-bold transition-colors ${pathname === link.href ? 'text-orange-primary' : 'hover:text-orange-primary'}`}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  );
}