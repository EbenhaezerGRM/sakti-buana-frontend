"use client";
import { useRef } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
const brands = {
  honeywell: "Honeywell",
  hikvision: "Hikvision",
  daikin: "Daikin",
  schneider: "Schneider Electric",
  cisco: "Cisco",
  mitsubishi: "Mitsubishi Electric",
  abb: "ABB",
  dahua: "Dahua",
  sharp: "Sharp",
  mikrotik: "MikroTik",
};
export default function Brands() {
  const rail = useRef(null);
  function move(direction) {
    const el = rail.current;
    const max = el.scrollWidth - el.clientWidth;
    const target =
      direction > 0 && el.scrollLeft >= max - 2
        ? 0
        : direction < 0 && el.scrollLeft < 2
          ? max
          : el.scrollLeft + direction * el.clientWidth;
    el.scrollTo({ left: target });
  }
  return (
    <section className="wrap brands" aria-labelledby="brands-title">
      <div className="heading">
        <div>
          <small>Katalog</small>
          <h2 id="brands-title">Merek Produk</h2>
        </div>
        <div className="controls">
          <button onClick={() => move(-1)} aria-label="Merek sebelumnya">
            <ArrowLeft />
          </button>
          <button onClick={() => move(1)} aria-label="Merek berikutnya">
            <ArrowRight />
          </button>
        </div>
      </div>
      <ul ref={rail} tabIndex={0} aria-label="Daftar merek produk">
        {Object.entries(brands).map(([key, name]) => (
          <li key={key}>
            <Image
              src={"/brands/" + key + ".png"}
              alt={name}
              width={130}
              height={52}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
