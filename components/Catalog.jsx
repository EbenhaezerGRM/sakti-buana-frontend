"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Download,
  Eye,
  LayoutGrid,
  List,
  Search,
  SearchX,
  FireExtinguisher,
  BellRing,
  Droplets,
  Cctv,
  Snowflake,
  Zap,
  Power,
  PanelsTopLeft,
  Network,
} from "lucide-react";
import { products } from "../lib/catalog";
import { pumps, pumpCatalog } from "../lib/pumps";
import styles from "./Catalog.module.css";

const icons = {
  apar: FireExtinguisher,
  alarm: BellRing,
  hidran: Droplets,
  cctv: Cctv,
  ac: Snowflake,
  genset: Power,
  kubikel: PanelsTopLeft,
  jaringan: Network,
  trafo: Zap,
};

function Results({ entries, list }) {
  return (
    <div className={list ? styles.list : styles.grid}>
      {entries.map(({ slug, name, description, specs }) => {
        const Icon = icons[slug];
        return (
          <Link
            className={styles.item}
            key={slug}
            href={"/produk/" + slug + "/"}
          >
            <div className={styles.media}>
              <Image
                className={styles[slug]}
                src={"/images/" + slug + ".webp"}
                width={480}
                height={300}
                alt=""
              />
            </div>
            <div className={styles.info}>
              {Icon && (
                <div className={styles.icon}>
                  <Icon />
                </div>
              )}
              <h3>{name}</h3>
              <p>{description}</p>
              <span>
                {specs ? "Lihat spesifikasi" : "Lihat detail"}
                <ArrowRight />
              </span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
function normalize(value) {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

export default function Catalog() {
  const [query, setQuery] = useState("");
  const [list, setList] = useState(false);
  const terms = query.trim().split(/\s+/).map(normalize);
  function matches(product) {
    const text = normalize(
      [
        product.name,
        product.slug,
        product.description,
        product.specs ? "pompa kebakaran hutan" : "",
        ...(product.items || Object.values(product.specs)),
      ].join(" "),
    );
    return terms.every((term) => text.includes(term));
  }
  const entries = products.filter(matches);
  const models = pumps.filter(matches);
  const count = entries.length + models.length;
  return (
    <div className={"wrap " + styles.catalog}>
      <div className={styles.toolbar}>
        <label>
          <Search />
          <input
            type="search"
            aria-label="Cari produk dan layanan"
            placeholder="Cari produk, layanan, atau model pompa…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
      </div>
      <div className={styles.row}>
        <div role="status">
          {query.trim() ? (
            <>
              <strong>{count}</strong> hasil pencarian
            </>
          ) : (
            <>
              Menampilkan <strong>{count} produk &amp; layanan</strong>
            </>
          )}
        </div>
        <div
          className={styles.views}
          role="group"
          aria-label="Tampilan katalog"
        >
          <button
            aria-label="Tampilan kartu"
            title="Tampilan kartu"
            aria-pressed={!list}
            onClick={() => setList(false)}
          >
            <LayoutGrid />
          </button>
          <button
            aria-label="Tampilan daftar"
            title="Tampilan daftar"
            aria-pressed={list}
            onClick={() => setList(true)}
          >
            <List />
          </button>
        </div>
      </div>
      {entries.length > 0 && <Results entries={entries} list={list} />}
      <section id="pompa" className={styles.pumps} hidden={!models.length}>
        <div className={styles.pumpTitle + " pdf-actions"}>
          <h2>Katalog Pompa Kebakaran Hutan</h2>
          <a className="btn pdf-download" download href={pumpCatalog}>
            <Download />
            Unduh
          </a>
          <a
            className="btn pdf-preview"
            href={pumpCatalog}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Eye />
            Preview
          </a>
        </div>
        <Results entries={models} list={list} />
      </section>
      {!count && (
        <div className={styles.empty}>
          <SearchX />
          <h2>Produk tidak ditemukan</h2>
          <p>Coba kata kunci lain, misalnya APAR, CCTV, atau Honda.</p>
          <button className="btn" onClick={() => setQuery("")}>
            Tampilkan semua
          </button>
        </div>
      )}
    </div>
  );
}
