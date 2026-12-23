import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Bitcoin through values',
  description: 'A short guide for explaining Bitcoin to a board or colleague in terms of what they value. Choose the values that matter to them and get an explanation framed around them.',
  openGraph: {
    title: 'Bitcoin through values | Bitcoin Treasury Solutions',
    description: 'A short guide for explaining Bitcoin to a board or colleague in terms of what they value.',
    type: 'website',
    url: 'https://bitcointreasurysolutions.com.au/values',
    images: [
      {
        url: '/images/open-graph-v2.png',
        width: 1200,
        height: 630,
        alt: 'Bitcoin Through Values - Bitcoin Treasury Solutions',
      },
    ],
  },
  alternates: {
    canonical: '/values',
  },
};

export default function ValuesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

