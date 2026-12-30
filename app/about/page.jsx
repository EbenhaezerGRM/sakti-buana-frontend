import { Intro } from "../../components/Sections";
import { address } from "../../lib/catalog";
import {
  ShieldCheck,
  Globe2,
  Medal,
  ArrowUpRight,
  Download,
  Eye,
} from "lucide-react";
import Link from "next/link";
export const metadata = { title: "Tentang Kami" };
const values = [
  [ShieldCheck, "Sakti", "Kekuatan untuk menghadapi tantangan."],
  [
    Globe2,
    "Buana",
    "Dunia yang kita jaga melalui perlindungan terhadap kehidupan dan lingkungan.",
  ],
  [
    Medal,
    "Perkasa",
    "Ketangguhan, kewibawaan, dan profesionalisme dalam bekerja.",
  ],
];
const missions = [
  "Menyediakan produk dan layanan proteksi kebakaran sesuai standar K3, nasional, dan internasional.",
  "Menjaga kelancaran operasional pelanggan melalui sistem mekanikal, elektrikal, dan infrastruktur TI yang andal.",
  "Mengutamakan keselamatan, keamanan, dan keandalan dalam setiap pekerjaan.",
  "Memanfaatkan teknologi untuk membangun sistem yang efisien dan berkelanjutan.",
  "Menumbuhkan budaya kerja yang profesional, disiplin, dan berintegritas.",
];
export default function Page() {
  return (
    <>
      <Intro label="Profil Perusahaan" title="Tentang Kami">
        <div className="pdf-actions" aria-label="Company Profile PDF">
          <strong>Company Profile</strong>
          <a className="btn pdf-download" download href="/profil-sakti-buana-perkasa.pdf">
            <Download /> Unduh
          </a>
          <a
            className="btn pdf-preview"
            href="/profil-sakti-buana-perkasa.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Eye /> Preview
          </a>
        </div>
      </Intro>
      <section className="wrap space profile">
        <div>
          <small>PT Sakti Buana Perkasa</small>
          <h2>
            Perlindungan adalah Prioritas Kami<span>.</span>
          </h2>
          <p>
            PT Sakti Buana Perkasa berdiri di Bekasi pada 2 September 2025
            sebagai perseroan terbatas yang bergerak di bidang pemadam
            kebakaran, keselamatan kerja, dan keamanan. Kami hadir untuk
            melindungi manusia, aset, dan lingkungan.
          </p>
          <p>
            Tim kami menangani pengadaan peralatan dan suku cadang, pemasangan
            sistem, serta pemeliharaan berkala. Selain proteksi kebakaran, kami
            menangani kamera pengawas, pendingin udara, instalasi listrik, dan
            jaringan komputer.
          </p>
          <Link className="more" href="/produk/">
            Lihat Produk &amp; Layanan <ArrowUpRight />
          </Link>
        </div>
        <aside>
          <h3>Data Perusahaan</h3>
          <dl>
            {[
              ["Nomor Induk Berusaha", "2309250109526"],
              ["Direktur Utama", "Andi Mulyadi"],
              ["Alamat Kantor", address],
            ].map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </section>
      <section className="tint">
        <div className="wrap space">
          <small>Filosofi Nama</small>
          <h2>Makna di balik nama kami</h2>
          <div className="grid">
            {values.map(([Icon, name, text]) => (
              <section className="value" key={name}>
                <Icon />
                <h3>{name}</h3>
                <p>{text}</p>
              </section>
            ))}
          </div>
        </div>
      </section>
      <section className="wrap space profile">
        <div>
          <small>Visi</small>
          <h2>Menjadi mitra tepercaya</h2>
          <p>
            Kami ingin menjadi perusahaan yang unggul dan berwibawa di bidang
            keselamatan, keamanan, dan teknologi, serta dipercaya di tingkat
            nasional maupun global untuk melindungi manusia, aset, dan
            lingkungan sesuai standar nasional dan internasional.
          </p>
        </div>
        <div>
          <small>Misi</small>
          <ol>
            {missions.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
