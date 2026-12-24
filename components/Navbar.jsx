"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  return (
    <header>
      <div
        className="wrap bar"
        onKeyDown={(e) => {
          if (e.key === "Escape") setOpen(false);
        }}
      >
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          <Image
            src="/images/stamp.png"
            width={168}
            height={60}
            alt="Sakti Buana Perkasa"
            priority
          />
        </Link>
        <nav className={open ? "open" : ""} id="nav">
          {Object.entries({
            "/": "Beranda",
            "/about/": "Tentang Kami",
            "/produk/": "Produk & Layanan",
            "/portofolio/": "Portofolio",
          }).map(([url, title]) => (
            <Link
              key={url}
              href={url}
              onClick={() => setOpen(false)}
              aria-current={
                (url === "/" ? path === url : path.startsWith(url.slice(0, -1)))
                  ? "page"
                  : undefined
              }
            >
              {title}
            </Link>
          ))}
        </nav>
        <Link className="btn" href="/kontak/" onClick={() => setOpen(false)}>
          Hubungi Kami <ArrowUpRight />
        </Link>
        <button
          aria-label="Menu navigasi"
          aria-controls="nav"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
