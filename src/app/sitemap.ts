import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL
    ? process.env.NEXT_PUBLIC_SITE_URL
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : 'https://hargrettadvisory.vercel.app';
  const routes = ['', '/services', '/about', '/how-we-work', '/insights', '/request-a-consultation', '/privacy-policy', '/terms-of-use', '/professional-disclaimer'];

  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '/insights' ? 'weekly' : 'monthly',
    priority: route === '' ? 1 : route === '/request-a-consultation' ? 0.9 : 0.7,
  }));
}
