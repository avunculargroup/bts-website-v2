import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

const mainPages = ['/training', '/coaching', '/accountants', '/about', '/research', '/contact', '/values'];
const legalPages = ['/privacy', '/terms'];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: SITE_URL, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    ...mainPages.map((route) => ({
      url: `${SITE_URL}${route}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    ...legalPages.map((route) => ({
      url: `${SITE_URL}${route}`,
      lastModified: new Date('2024-01-01'),
      changeFrequency: 'yearly' as const,
      priority: 0.5,
    })),
  ];
}
