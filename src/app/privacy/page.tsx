import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { Container } from '@/components/Container';
import { MarkdownRenderer } from '@/components/MarkdownRenderer';
import { readFile } from 'fs/promises';
import { join } from 'path';

export const metadata: Metadata = pageMetadata({
  path: '/privacy',
  title: 'Privacy policy',
  description:
    'How Bitcoin Treasury Solutions collects, uses and protects the personal information you give us through this website, our forms and our emails.',
  image: 'home',
  imageAlt: 'Bitcoin Treasury Solutions',
});

async function getPrivacyPolicy() {
  const filePath = join(process.cwd(), 'PRIVACY.md');
  const content = await readFile(filePath, 'utf-8');
  return content;
}

export default async function PrivacyPage() {
  const content = await getPrivacyPolicy();

  return (
    <div className='min-h-screen bg-background'>
      <Container className='py-16 lg:py-24'>
        <div className='max-w-4xl mx-auto'>
          {/* Page Header */}
          <div className='text-center mb-16'>
            <h1 className='text-4xl sm:text-5xl lg:text-6xl font-bold text-[#1A1915] font-display mb-6'>
              Privacy Policy
            </h1>
          </div>

          {/* Content */}
          <div className='prose prose-primary max-w-none'>
            <MarkdownRenderer content={content} />
          </div>
        </div>
      </Container>
    </div>
  );
}

