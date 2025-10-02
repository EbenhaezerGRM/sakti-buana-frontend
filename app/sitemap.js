async function fetchCollection(collectionName) {
    const apiUrl = process.env.STRAPI_API_URL;
    const apiToken = process.env.STRAPI_API_TOKEN;
    if (!apiUrl || !apiToken) return [];
    
    try {
        const res = await fetch(`${apiUrl}/api/${collectionName}?fields[0]=slug&fields[1]=updatedAt`, {
            headers: { 'Authorization': `Bearer ${apiToken}` }
        });
        if (!res.ok) return [];
        const response = await res.json();
        return response.data || [];
    } catch (error) {
        console.error(`Error fetching ${collectionName}:`, error);
        return [];
    }
}

export default async function sitemap() {
  const baseUrl = "https://www.saktibuanaperkasa.com";

  const [products, portfolios, articles] = await Promise.all([
    fetchCollection('produks'),
    fetchCollection('portofolios'),
    // fetchCollection('artikels'), 
  ]);

  const productUrls = products.map((item) => {
    const attrs = item.attributes || item;
    return {
      url: `${baseUrl}/produk/${attrs.slug}`,
      lastModified: new Date(attrs.updatedAt).toISOString(),
      changeFrequency: 'weekly',
      priority: 0.8,
    };
  });
  
  const portfolioUrls = portfolios.map((item) => {
    const attrs = item.attributes || item;
    return {
      url: `${baseUrl}/portofolio/${attrs.slug}`,
      lastModified: new Date(attrs.updatedAt).toISOString(),
      changeFrequency: 'monthly',
      priority: 0.7,
    };
  });

  // const articleUrls = articles.map((item) => {
  //   const attrs = item.attributes || item;
  //   return {
  //     url: `${baseUrl}/blog/${attrs.slug}`,
  //     lastModified: new Date(attrs.updatedAt).toISOString(),
  //     changeFrequency: 'weekly',
  //     priority: 0.6,
  //   };
  // });

  const staticRoutes = [
    { route: '/', priority: 1.0, changeFrequency: 'daily' },
    { route: '/produk', priority: 0.9, changeFrequency: 'weekly' },
    { route: '/layanan', priority: 0.8, changeFrequency: 'monthly' },
    { route: '/portofolio', priority: 0.8, changeFrequency: 'monthly' },
    { route: '/sertifikat', priority: 0.6, changeFrequency: 'yearly' },
    { route: '/tentang', priority: 0.7, changeFrequency: 'yearly' },
    { route: '/hubungi-kami', priority: 0.5, changeFrequency: 'yearly' },
    // { route: '/blog', priority: 0.7, changeFrequency: 'weekly' },
  ].map(({ route, priority, changeFrequency }) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency,
    priority,
  }));

  return [
    ...staticRoutes,
    ...productUrls,
    ...portfolioUrls,
    // ...articleUrls,
  ];
}