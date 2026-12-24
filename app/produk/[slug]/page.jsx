import { pumps, pumpCatalog } from "../../../lib/pumps";
import { products, wa } from "../../../lib/catalog";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight, MessageCircle } from "lucide-react";
const catalog = [...products, ...pumps];
export function generateStaticParams() {
  return catalog.map(({ slug }) => ({ slug }));
}
async function getProduct(params) {
  const { slug } = await params;
  return catalog.find((p) => p.slug === slug);
}
export async function generateMetadata({ params }) {
  return { title: (await getProduct(params)).name };
}
export default async function Page({ params }) {
  const p = await getProduct(params);
  return (
    <div className="wrap space">
      <nav className="crumb" aria-label="Jejak navigasi">
        <Link href="/">Beranda</Link>
        <ChevronRight />
        <Link href="/produk/">Produk &amp; Layanan</Link>
        <ChevronRight />
        {p.specs && (
          <>
            <Link href="/produk/#pompa">Pompa Kebakaran Hutan</Link>
            <ChevronRight />
          </>
        )}
        <span aria-current="page">{p.name}</span>
      </nav>
      <div className="split space">
        <figure className={p.specs ? "pump-photo" : undefined}>
          <Image
            className="product"
            src={"/images/" + p.slug + ".webp"}
            width={420}
            height={310}
            alt={p.name}
          />
        </figure>
        <div>
          <h1>{p.name}</h1>
          <p>{p.description}</p>
          {p.specs ? (
            <dl className="specs">
              {Object.entries(p.specs).map(([key, value]) => (
                <div key={key}>
                  <dt>{key}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <ul>
              {p.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
          <a
            className="btn"
            href={
              wa +
              "?text=" +
              encodeURIComponent(
                "Halo, saya ingin berkonsultasi tentang " + p.name + ".",
              )
            }
          >
            <MessageCircle />
            Tanya via WhatsApp
          </a>
          {p.specs && (
            <p>
              <a
                className="more"
                href={pumpCatalog + "#page=" + p.page}
                target="_blank"
                rel="noopener noreferrer"
              >
                Lihat katalog asli · Halaman {p.page} ↗
              </a>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
