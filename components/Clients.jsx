import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { featuredClients } from "../lib/clients";
import styles from "./Clients.module.css";

export default function Clients() {
  return (
    <section className={styles.band} aria-labelledby="clients-title">
      <div className={"wrap " + styles.content}>
        <div className={styles.heading}>
          <h2 id="clients-title">Klien Kami</h2>
          <Link href="/portofolio/" className="more">
            Lihat Portofolio <ArrowUpRight />
          </Link>
        </div>
        <div className={styles.logos}>
          {featuredClients.map(([id, name]) => (
            <Link
              key={id}
              href={"/portofolio/#klien-" + id}
              aria-label={"Lihat pekerjaan untuk " + name}
              title={name}
            >
              <Image
                src={"/clients/" + id + ".png"}
                alt={name}
                width={140}
                height={id === "mandom" ? 64 : 42}
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
