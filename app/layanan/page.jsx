import Link from "next/link";

export const metadata = { robots: { index: false } };

export default function LegacyServices() {
  return (
    <>
      <meta httpEquiv="refresh" content="0;url=/produk/" />
      <Link href="/produk/">Produk &amp; Layanan</Link>
    </>
  );
}
