import { ArrowUpRight } from "lucide-react";
import { products } from "../lib/catalog";
import Link from "next/link";
import Image from "next/image";
export function Intro({ label, title, children }) {
  return (
    <section className="intro">
      <div className="wrap">
        <small>{label}</small>
        <h1>{title}</h1>
        {children}
      </div>
    </section>
  );
}
export function Cards({ entries = products }) {
  return (
    <div className="grid">
      {entries.map((p) => (
        <Link
          className={"card catalog " + (p.specs ? "pump " : "") + p.slug}
          key={p.slug}
          href={"/produk/" + p.slug + "/"}
        >
          <Image
            src={"/images/" + p.slug + ".webp"}
            width={240}
            height={155}
            alt={p.name}
          />
          <h3>
            {p.name} <ArrowUpRight />
          </h3>
          <p>{p.description}</p>
        </Link>
      ))}
    </div>
  );
}
export function About() {
  return (
    <div className="wrap split space summary">
      <div>
        <small>Tentang Kami</small>
        <h2>
          PT Sakti Buana Perkasa<span>.</span>
        </h2>
      </div>
      <div>
        <p>
          Berdiri di Bekasi pada 2 September 2025, kami membantu perusahaan
          melindungi manusia, aset, dan lingkungan melalui pengadaan, instalasi,
          dan pemeliharaan sistem keselamatan serta infrastruktur teknis.
        </p>
        <Link className="more" href="/about/">
          Profil Perusahaan <ArrowUpRight />
        </Link>
      </div>
    </div>
  );
}
