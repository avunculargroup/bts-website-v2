import fs from 'fs';
import path from 'path';
import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { Container } from '@/components/Container';
import { Masthead } from '@/components/po/Masthead';
import { MarkdownRenderer } from '@/components/MarkdownRenderer';
import { withoutLeadingHeading } from '@/lib/markdown';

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
  // The page title comes from the masthead, so drop the file's own heading.
  const content = withoutLeadingHeading(fs.readFileSync(termsPath, 'utf8'));

  return (
    <>
      <Masthead eyebrow='Legal' title='Terms of service' />
      <section className='bg-[#FAFAF8]'>
        <Container maxWidth='4xl' className='py-16 lg:py-24'>
          <MarkdownRenderer content={content} />
        </Container>
      </section>
    </>
  );
}
