import fs from 'fs';
import path from 'path';
import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { Container } from '@/components/Container';
import { MarkdownRenderer } from '@/components/MarkdownRenderer';

export const dynamic = 'force-static';

export const metadata: Metadata = pageMetadata({
  path: '/terms',
  title: 'Terms of service',
  description:
    'The terms that apply when you use the Bitcoin Treasury Solutions website and its forms, including enquiries and email sign-ups.',
  image: 'home',
  imageAlt: 'Bitcoin Treasury Solutions',
});

export default function TermsOfServicePage() {
  const termsPath = path.join(process.cwd(), 'TERMS_OF_SERVICE.md');
  const content = fs.readFileSync(termsPath, 'utf8');

  return (
    <div className='bg-background'>
      <Container className='py-16'>
        <MarkdownRenderer content={content} />
      </Container>
    </div>
  );
}


