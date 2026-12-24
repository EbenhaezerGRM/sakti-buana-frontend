import Catalog from "../../components/Catalog";
import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { wa } from "../../lib/catalog";
import styles from "../../components/Catalog.module.css";

export const metadata = { title: "Produk & Layanan" };

export default function Page() {
  return (
    <div className={styles.page}>
      <section className={styles.banner}>
        <Image src="/images/hydrant.webp" alt="" fill priority />
        <div className="wrap">
          <small>Katalog</small>
          <h1>
            Produk <em>&amp;</em> Layanan
          </h1>
          <p>
            Temukan peralatan, jasa instalasi, dan layanan perawatan untuk
            kebutuhan bisnis Anda.
          </p>
        </div>
      </section>
      <Catalog />
      <div className={"wrap " + styles.consult}>
        <div>
          <h2>Butuh bantuan memilih produk?</h2>
          <p>Ceritakan kebutuhan dan lokasi proyek Anda kepada tim kami.</p>
        </div>
        <a className="btn" href={wa}>
          <MessageCircle /> Konsultasi WhatsApp
        </a>
      </div>
    </div>
  );
}
