import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

/**
 * Pages and the date each one's content last changed. Update a page's date
 * when you change what it says, so search engines can trust these dates.
 */
const pages: Array<{ path: string; updated: string; priority: number; changeFrequency: 'weekly' | 'monthly' | 'yearly' }> = [
  { path: '/', updated: '2027-01-01', priority: 1, changeFrequency: 'monthly' },
  { path: '/training', updated: '2027-01-01', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/coaching', updated: '2027-01-01', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/accountants', updated: '2027-01-01', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/about', updated: '2027-01-01', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/research', updated: '2027-01-01', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/contact', updated: '2026-12-23', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/values', updated: '2027-01-01', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/privacy', updated: '2027-01-01', priority: 0.5, changeFrequency: 'yearly' },
  { path: '/terms', updated: '2027-01-01', priority: 0.5, changeFrequency: 'yearly' },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(({ path, updated, priority, changeFrequency }) => ({
    url: path === '/' ? SITE_URL : `${SITE_URL}${path}`,
    lastModified: new Date(`${updated}T00:00:00+11:00`),
    changeFrequency,
    priority,
  }));
}
