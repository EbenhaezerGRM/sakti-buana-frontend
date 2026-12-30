import Advantages from "../components/Advantages";
import FAQ from "../components/FAQ";
import Brands from "../components/Brands";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { About, Cards } from "../components/Sections";
import { products } from "../lib/catalog";
import Hero from "../components/Hero";
import Clients from "../components/Clients";
export default function Home() {
  return (
    <>
      <Hero />
      <Clients />
      <section className="wrap showcase" id="katalog">
        <div className="heading">
          <div>
            <small>Katalog</small>
            <h2>Produk &amp; Layanan</h2>
          </div>
          <Link className="more" href="/produk/">
            Lihat Semua <ArrowUpRight />
          </Link>
        </div>
        <Cards entries={products.slice(0, 3)} />
        <Link href="/produk/#pompa" className="pump-link">
          <span>Pompa Kebakaran Hutan</span>{" "}
          <b>
            Lihat katalog pompa <ArrowUpRight />
          </b>
        </Link>
      </section>
      <div className="tint">
        <About />
      </div>
      <Advantages />
      {/* <Brands /> */}
      <FAQ />
    </>
  );
}
