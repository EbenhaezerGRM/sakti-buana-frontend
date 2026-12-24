import { HardHat, Layers, ShieldCheck, Wrench } from "lucide-react";
const benefits = [
  [
    HardHat,
    "Tim berpengalaman",
    "Tim kami menangani pekerjaan dari isi ulang APAR hingga pemeliharaan sistem pemadam di pabrik.",
  ],
  [
    Layers,
    "Solusi terintegrasi",
    "Koordinasikan proteksi kebakaran, CCTV, listrik, dan jaringan komputer dengan satu tim.",
  ],
  [
    ShieldCheck,
    "Keselamatan kerja",
    "Kami mengutamakan keselamatan pekerja dan penghuni gedung dengan mengacu pada standar K3.",
  ],
  [
    Wrench,
    "Layanan menyeluruh",
    "Kami membantu sejak pengadaan dan pemasangan hingga perbaikan serta pemeliharaan berkala.",
  ],
];
export default function Advantages() {
  return (
    <section className="wrap advantages" aria-labelledby="benefits">
      <small>Keunggulan</small>
      <h2 id="benefits">Mengapa Memilih Kami?</h2>
      <div>
        {benefits.map(([Icon, title, copy]) => (
          <article key={title}>
            <Icon />
            <h3>{title}</h3>
            <p>{copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
