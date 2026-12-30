import QuickActions from "../components/QuickActions";
import "@fontsource/plus-jakarta-sans/latin-400.css";
import "@fontsource/plus-jakarta-sans/latin-600.css";
import "@fontsource/plus-jakarta-sans/latin-700.css";
import "@fontsource/plus-jakarta-sans/latin-800.css";
import "./globals.css";
import Navbar from "../components/Navbar";
import Link from "next/link";
import { Mail, Phone, ArrowUpRight } from "lucide-react";
import { email, address } from "../lib/catalog";
export const metadata = {
  title: {
    default: "PT Sakti Buana Perkasa",
    template: "%s | PT Sakti Buana Perkasa",
  },
  description:
    "Pengadaan, instalasi dan pemeliharaan sistem proteksi kebakaran, keamanan, mekanikal, elektrikal dan jaringan komputer di Bekasi.",
};
export default function Layout({ children }) {
  return (
    <html lang="id">
      <body id="atas">
        <Navbar />
        <main>{children}</main>
        <QuickActions />
        <footer>
          <div className="wrap footgrid">
            <div>
              <h3>PT Sakti Buana Perkasa</h3>
              <p>{address}</p>
            </div>
            <div>
              <strong>Jelajahi</strong>
              <Link href="/about/">Tentang Kami</Link>
              <Link href="/produk/">Produk &amp; Layanan</Link>
              <Link href="/portofolio/">Portofolio</Link>
              <Link href="/#faq">Pertanyaan Umum</Link>
              <a href="/profil-sakti-buana-perkasa.pdf" download>
                Unduh Company Profile (PDF)
              </a>
            </div>
            <div>
              <strong>Hubungi Kami</strong>
              <a href="tel:+6281180001724">
                <Phone />
                0811 8000 1724
              </a>
              <a href={"mailto:" + email}>
                <Mail />
                {email}
              </a>
              <Link href="/kontak/">
                Lokasi Kantor <ArrowUpRight />
              </Link>
            </div>
          </div>
          <div className="wrap bar">
            <strong>© 2026 PT Sakti Buana Perkasa</strong>
            <a href="#atas">Kembali ke atas ↑</a>
          </div>
        </footer>
      </body>
    </html>
  );
}
