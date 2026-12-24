import Link from "next/link";
import { ArrowRight } from "lucide-react";
export default function NotFound() {
  return (
    <section className="wrap space missing">
      <small>404</small>
      <h1>Halaman tidak ditemukan</h1>
      <p>
        Alamat ini mungkin sudah berubah. Anda bisa kembali ke beranda atau
        melihat katalog kami.
      </p>
      <div className="actions">
        <Link className="btn" href="/">
          Kembali ke Beranda <ArrowRight />
        </Link>
        <Link className="more" href="/produk/">
          Produk &amp; Layanan
        </Link>
      </div>
    </section>
  );
}
