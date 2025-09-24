export default async function sitemap() {
  const baseUrl = "https://www.saktibuanaperkasa.com";
  const apiBase = "https://api.saktibuanaperkasa.com/api";

  const [artikelsRes, portofoliosRes, produksRes] = await Promise.all([
    fetch(`${apiBase}/artikels?populate=slug`),
    fetch(`${apiBase}/portofolios?populate=slug`),
    fetch(`${apiBase}/produks?populate=slug`),
  ]);

  const artikelsData = await artikelsRes.json();
  const portofoliosData = await portofoliosRes.json();
  const produksData = await produksRes.json();

  const artikelUrls = artikelsData.data.map((item) => ({
    url: `${baseUrl}/blog/${item.attributes.slug}`,
    lastModified: item.attributes.updatedAt,
    changefreq: 'weekly',
    priority: 0.6,
  }));

  const portofolioUrls = portofoliosData.data.map((item) => ({
    url: `${baseUrl}/portofolio/${item.attributes.slug}`,
    lastModified: item.attributes.updatedAt,
    changefreq: 'monthly',
    priority: 0.6,
  }));

  const produkUrls = produksData.data.map((item) => ({
    url: `${baseUrl}/produk/${item.attributes.slug}`,
    lastModified: item.attributes.updatedAt,
    changefreq: 'weekly',
    priority: 0.8,
  }));

  const staticRoutes = [
    { route: '/', priority: 1.0, changefreq: 'daily' },
    { route: '/produk', priority: 0.8, changefreq: 'weekly' },
    { route: '/portofolio', priority: 0.7, changefreq: 'monthly' },
    { route: '/blog', priority: 0.6, changefreq: 'weekly' },
    { route: '/sertifikasi', priority: 0.6, changefreq: 'yearly' },
    { route: '/tentang-kami', priority: 0.7, changefreq: 'yearly' },
    { route: '/kontak', priority: 0.9, changefreq: 'yearly' },
  ].map(({ route, priority, changefreq }) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString(),
    changefreq,
    priority,
  }));

  return [
    ...staticRoutes,
    ...artikelUrls,
    ...portofolioUrls,
    ...produkUrls,
  ];
}