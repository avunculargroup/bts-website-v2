import type { Metadata } from 'next';
import { SITE_URL, site } from '@/lib/site';

interface PageMetaOptions {
  /** Path of the page, starting with a slash. */
  path: string;
  /** Page title without the site name; the layout's template adds it. */
  title: string;
  /** 120 to 160 characters, plain and specific to the page. */
  description: string;
  /** Sharing image in public/images/og, without the extension. */
  image: string;
  /** Alt text for the sharing image. */
  imageAlt: string;
}

/**
 * Title, description, canonical URL and sharing tags for one page.
 * Sharing images are 1200 by 630 PNGs in public/images/og.
 */
export function pageMetadata({ path, title, description, image, imageAlt }: PageMetaOptions): Metadata {
  const url = path === '/' ? SITE_URL : `${SITE_URL}${path}`;
  const fullTitle = path === '/' ? title : `${title} | ${site.name}`;
  const images = [{ url: `/images/og/${image}.png`, width: 1200, height: 630, alt: imageAlt, type: 'image/png' }];
  return {
    title: path === '/' ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      locale: 'en_AU',
      siteName: site.name,
      url,
      title: fullTitle,
      description,
      images,
    },
    twitter: {
      card: 'summary_large_image',
      site: '@btreasuryau',
      creator: '@btreasuryau',
      title: fullTitle,
      description,
      images: images.map((i) => i.url),
    },
  };
}
