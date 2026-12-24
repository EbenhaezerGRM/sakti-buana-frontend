import { ChevronDown, MessageCircle } from "lucide-react";
import { wa } from "../lib/catalog";

const questions = [
  [
    "Apakah APAR bisa diisi ulang?",
    "Ya. Kirim foto label tabung, kapasitas, jumlah unit, dan lokasi Anda agar tim kami dapat memeriksa kebutuhan isi ulang.",
  ],
  [
    "Apa saja jenis alat pemadam yang tersedia?",
    "Kami menyediakan APAR dan APAB dengan media serbuk kimia ABC, karbon dioksida (CO₂), foam, dan AF11 Hallotron non-CFC.",
  ],
  [
    "Apakah ada layanan pemeliharaan berkala?",
    "Ada. Kami melayani kontrak servis genset dan pemeliharaan peralatan seperti AC, trafo, serta panel kubikel. Jadwal dan lingkup pekerjaan disesuaikan dengan kondisi peralatan.",
  ],
  [
    "Apakah layanan tersedia di luar Bekasi?",
    "Tim kami pernah menangani pekerjaan di Jakarta, Tangerang, Bandung, Pekanbaru, dan Pontianak. Hubungi kami untuk memastikan ketersediaan layanan di lokasi Anda.",
  ],
  [
    "Bagaimana cara meminta penawaran harga?",
    "Kirim jenis pekerjaan, jumlah unit, spesifikasi peralatan, dan lokasi proyek melalui WhatsApp atau email. Jika ada, sertakan foto peralatan agar kebutuhan Anda lebih mudah dinilai.",
  ],
];

export default function FAQ() {
  return (
    <section className="tint" id="faq">
      <div className="wrap space questions">
        <div>
          <small>FAQ</small>
          <h2>Pertanyaan yang Sering Diajukan</h2>
          <a className="more" href={wa}>
            <MessageCircle />
            Tanya langsung via WhatsApp
          </a>
        </div>
        <div>
          {questions.map(([question, answer]) => (
            <details name="faq" key={question}>
              <summary>
                {question}
                <ChevronDown />
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
