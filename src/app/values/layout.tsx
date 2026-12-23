import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  path: '/values',
  title: 'Bitcoin through values',
  description:
    'A short guide for explaining Bitcoin to a board or colleague in terms of what they value. Choose the values that matter to them and get talking points.',
  image: 'values',
  imageAlt: 'Bitcoin through values.',
});

export default function ValuesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

