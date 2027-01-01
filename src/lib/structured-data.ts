/**
 * Utility functions for generating structured data (JSON-LD) schemas
 */

export interface BreadcrumbItem {
  name: string;
  url: string;
}

/**
 * Video details for a VideoObject. Google needs a real upload date and
 * duration to show a video result, so both are required: copy them from the
 * video's YouTube page (uploadDate as YYYY-MM-DD, duration as ISO 8601, e.g. PT12M30S).
 */
export interface VideoObjectData {
  name: string;
  description: string;
  videoId: string;
  uploadDate: string;
  duration: string;
  thumbnailUrl?: string;
}

/**
 * Generates a BreadcrumbList schema for a page
 * @param items Array of breadcrumb items (Home should be first)
 * @returns BreadcrumbList schema object
 */
export function generateBreadcrumbSchema(items: BreadcrumbItem[]) {
  const BASE_URL = 'https://bitcointreasurysolutions.com.au';

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url.startsWith('http') ? item.url : `${BASE_URL}${item.url}`
    }))
  };
}

/**
 * Generates a VideoObject schema for YouTube videos
 * @param data Video metadata
 * @returns VideoObject schema object
 */
export function generateVideoSchema(data: VideoObjectData) {
  const thumbnailUrl = data.thumbnailUrl || `https://img.youtube.com/vi/${data.videoId}/maxresdefault.jpg`;
  const contentUrl = `https://www.youtube.com/watch?v=${data.videoId}`;
  const embedUrl = `https://www.youtube.com/embed/${data.videoId}`;

  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    "name": data.name,
    "description": data.description,
    "thumbnailUrl": thumbnailUrl,
    "duration": data.duration,
    "uploadDate": data.uploadDate,
    "contentUrl": contentUrl,
    "embedUrl": embedUrl,
    "publisher": {
      "@type": "Organization",
      "name": "Bitcoin Treasury Solutions",
      "logo": {
        "@type": "ImageObject",
        "url": "https://bitcointreasurysolutions.com.au/images/logo.svg"
      }
    }
  };

  return schema;
}
