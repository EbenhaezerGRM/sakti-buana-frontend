export default async function sitemap() {
  const baseUrl = "https://www.namadomainanda.com"; // Ganti dengan domain Anda nanti

  // Tambahkan URL statis
  const staticRoutes = [
    '/',
    '/produk',
    '/layanan',
    '/portofolio',
    '/sertifikat',
    '/tentang',
    '/hubungi-kami',
    '/blog'
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString(),
  }));

  // Nanti Anda bisa fetch URL dinamis dari Strapi (produk, blog) dan menggabungkannya di sini
  // Contoh:
  // const productUrls = await fetch(...);
  // const blogUrls = await fetch(...);
  // return [...staticRoutes, ...productUrls, ...blogUrls];

  return staticRoutes;
}