import type { Metadata } from 'next';
import { readFile } from 'fs/promises';
import { join } from 'path';
import { pageMetadata } from '@/lib/seo';
import { Container } from '@/components/Container';
import { Masthead } from '@/components/po/Masthead';
import { MarkdownRenderer } from '@/components/MarkdownRenderer';
import { withoutLeadingHeading } from '@/lib/markdown';

export const metadata: Metadata = pageMetadata({
  path: '/privacy',
  title: 'Privacy policy',
  description:
    'How Bitcoin Treasury Solutions collects, uses and protects the personal information you give us through this website, our forms and our emails.',
  image: 'home',
  imageAlt: 'Bitcoin Treasury Solutions',
});

export default async function PrivacyPage() {
  // The page title comes from the masthead, so drop the file's own heading.
  const content = withoutLeadingHeading(await readFile(join(process.cwd(), 'PRIVACY.md'), 'utf-8'));

  return (
    <>
      <Masthead eyebrow='Legal' title='Privacy policy' />
      <section className='bg-[#FAFAF8]'>
        <Container maxWidth='4xl' className='py-16 lg:py-24'>
          <MarkdownRenderer content={content} />
        </Container>
      </section>
    </>
  );
}
