import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowDown, MessageCircle } from "lucide-react";
import { wa } from "../lib/catalog";
import { projects } from "../lib/projects";
import Count from "./Count";
import styles from "./Hero.module.css";

const stats = [
  [projects.length, "Pekerjaan"],
  [new Set(projects.map(([client]) => client)).size, "Klien"],
  [new Set(projects.map(([, city]) => city)).size, "Kota"],
];

export default function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="headline">
      <Image
        className={styles.photo}
        src="/images/hydrant.webp"
        alt=""
        fill
        priority
      />
      <div className="wrap">
        <div className={styles.copy}>
          <small>PT Sakti Buana Perkasa</small>
          <h1 id="headline">
            Perlindungan adalah
            <br />
            <em>Prioritas Kami.</em>
          </h1>
          <p>
            Kami memasang dan merawat sistem proteksi kebakaran, keamanan,
            kelistrikan, serta jaringan TI untuk menjaga operasional bisnis
            Anda.
          </p>
          <div className={styles.buttons}>
            <Link className="btn" href="/produk/">
              Produk &amp; Layanan <ArrowRight />
            </Link>
            <a className="btn outline" href={wa}>
              <MessageCircle /> Konsultasi WhatsApp
            </a>
          </div>
        </div>
        <div className={styles.bottom}>
          <Link
            href="/portofolio/"
            className={styles.stats}
            aria-label="Lihat portofolio proyek"
          >
            {stats.map(([value, label]) => (
              <span key={label}>
                <Count value={value} />
                {label}
              </span>
            ))}
          </Link>
          <a
            href="#katalog"
            className={styles.explore}
            aria-label="Jelajahi katalog"
          >
            <span>Jelajahi</span>
            <ArrowDown />
          </a>
        </div>
      </div>
    </section>
  );
}
