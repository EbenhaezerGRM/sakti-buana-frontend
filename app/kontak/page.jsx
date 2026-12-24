import { Intro } from "../../components/Sections";
import { address, wa, email } from "../../lib/catalog";
import { MessageCircle, Mail, Phone } from "lucide-react";
export const metadata = { title: "Hubungi Kami" };
export default function Page() {
  return (
    <>
      <Intro label="Kontak" title="Hubungi Kami" />
      <div className="wrap split space">
        <div>
          <h2>Konsultasi & Penawaran</h2>
          <p>
            Sampaikan jenis peralatan, jumlah unit, atau lokasi proyek Anda
            kepada tim kami.
          </p>
          <a className="more" href="tel:+6281180001724">
            <Phone />
            0811 8000 1724
          </a>
          <p>
            <a className="more" href={"mailto:" + email}>
              <Mail />
              {email}
            </a>
          </p>
          <a className="btn" href={wa}>
            <MessageCircle />
            Chat WhatsApp
          </a>
        </div>
        <div className="card">
          <small>Kantor</small>
          <h3>PT Sakti Buana Perkasa</h3>
          <p>{address}</p>
        </div>
      </div>
    </>
  );
}
