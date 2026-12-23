import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Container } from '@/components/Container';
import { Masthead } from '@/components/po/Masthead';
import { Eyebrow } from '@/components/po/Eyebrow';
import { VideoEmbed } from '@/components/po/VideoEmbed';
import { NoteAndMinute } from '@/components/po/NoteAndMinute';
import { faqData } from '@/lib/faq';
import { generateBreadcrumbSchema, generateVideoSchema } from '@/lib/structured-data';

export const metadata: Metadata = pageMetadata({
  path: '/research',
  title: 'Bitcoin research and FAQ',
  description:
    "Reports, videos and answers to common questions about Bitcoin, gathered by Bitcoin Treasury Solutions for finance leaders, boards and their teams.",
  image: 'research',
  imageAlt: 'Reading for the people who answer for the decision.',
});

const reading = [
  {
    title: 'What’s driving Bitcoin adoption in 2025',
    source: 'River Financial',
    type: 'Report',
    description: 'A report on who is adopting Bitcoin, how, and the factors behind it.',
    image: '/images/river_financial.png',
    href: 'https://river.com/learn/files/river-bitcoin-adoption-report-2025.pdf',
  },
  {
    title: 'The case for Bitcoin',
    source: 'Fidelity',
    type: 'Research',
    description: 'A framework for understanding the features that set Bitcoin apart from other assets.',
    image: '/images/fidelity-investments.jpg',
    href: 'https://institutional.fidelity.com/advisors/insights/topics/investing-ideas/the-case-for-bitcoin',
  },
  {
    title: 'In conversation with Shane Oliver',
    source: 'AMP',
    type: 'Video',
    description: 'AMP’s chief economist discusses Bitcoin and institutional adoption.',
    image: '/images/oliver-shane-650-2020.jpg',
    href: 'https://www.youtube.com/watch?v=yaU9yN-wJr8',
  },
];

const videos = [
  {
    id: 'Bphcovq_VUk',
    title: 'Carri Crawford with Sevan Tuna of Alexander Spencer',
    description: 'An accounting firm on the Bitcoin questions its clients are asking.',
  },
  {
    id: '7rHreBFqS7o',
    title: 'Adam Back in interview',
    description: 'The cryptographer whose work Bitcoin draws on, in conversation.',
  },
  {
    id: 'ebgkAdaf7d0',
    title: 'Is Bitcoin a Ponzi scheme?',
    description: 'Why Bitcoin does not fit the pattern of an investment fraud.',
  },
  {
    id: 'LOEpthZlps0',
    title: 'What is Bitcoin backed by?',
    description: 'Where Bitcoin’s value comes from, compared with backed currencies.',
  },
];

export default function ResearchPage() {
  const breadcrumb = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Research', url: '/research' },
  ]);
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqData.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };
  const videoSchemas = videos.map((v) =>
    generateVideoSchema({ name: v.title, description: v.description, videoId: v.id })
  );

  return (
    <>
      {[breadcrumb, faqSchema, ...videoSchemas].map((schema, i) => (
        <script key={i} type='application/ld+json' dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}

      <Masthead
        eyebrow='Research'
        title='Reading for the people who answer for the decision.'
        intro='Reports, videos and plain answers to the questions we hear most, gathered for finance leaders and their teams.'
      />

      {/* Reading */}
      <section className='bg-[#FAFAF8]'>
        <Container maxWidth='6xl' className='py-20 sm:py-28'>
          <Eyebrow>Reading</Eyebrow>
          <h2 className='font-display font-medium text-[34px] sm:text-[40px] leading-tight text-[#1A1915] mb-12'>
            Reports worth your time
          </h2>
          <div className='grid gap-6 md:grid-cols-3'>
            {reading.map((r) => (
              <a
                key={r.href}
                href={r.href}
                target='_blank'
                rel='noopener noreferrer'
                className='group flex flex-col bg-white border border-[#E8E3D6] rounded-[2px] overflow-hidden text-[#1A1915] hover:text-[#1A1915] hover:border-[#C9A84C] transition-colors'
              >
                <Image src={r.image} alt='' width={600} height={340} className='w-full aspect-[16/9] object-cover' />
                <div className='p-7 flex flex-col flex-1'>
                  <p className='font-label text-[10.5px] uppercase tracking-[0.22em] text-[#7A5F20] mb-3'>
                    {r.type} · {r.source}
                  </p>
                  <h3 className='font-display font-medium text-[24px] leading-snug mb-2'>{r.title}</h3>
                  <p className='text-[15px] text-[#4A4740] mb-6'>{r.description}</p>
                  <span className='mt-auto inline-flex items-center gap-1 text-sm font-medium'>
                    Open
                    <ArrowUpRight className='h-4 w-4 text-[#7A5F20]' strokeWidth={1.5} aria-hidden='true' />
                    <span className='sr-only'>(opens in a new tab)</span>
                  </span>
                </div>
              </a>
            ))}
          </div>
        </Container>
      </section>

      {/* Videos */}
      <section className='bg-charcoal-glow'>
        <Container maxWidth='6xl' className='py-20 sm:py-28'>
          <Eyebrow tone='dark'>Watch</Eyebrow>
          <h2 className='font-display font-medium text-[34px] sm:text-[40px] leading-tight text-[#F4F0E6] mb-12'>
            Videos
          </h2>
          <div className='grid gap-10 md:grid-cols-2'>
            {videos.map((v) => (
              <div key={v.id}>
                <VideoEmbed videoId={v.id} title={v.title} />
                <h3 className='font-display font-medium text-[22px] text-[#F4F0E6] mt-5 mb-1'>{v.title}</h3>
                <p className='text-[15px] text-[#BDB7AA] mb-0'>{v.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section id='faqs' className='bg-[#FAFAF8] scroll-mt-20'>
        <Container maxWidth='4xl' className='py-20 sm:py-28'>
          <Eyebrow>Questions we hear</Eyebrow>
          <h2 className='font-display font-medium text-[34px] sm:text-[40px] leading-tight text-[#1A1915] mb-10'>
            Common questions and criticisms
          </h2>
          <div className='border-t border-[#E8E3D6]'>
            {faqData.map((faq) => (
              <details key={faq.question} className='group border-b border-[#E8E3D6]'>
                <summary className='flex cursor-pointer list-none items-start justify-between gap-6 py-6 font-display font-medium text-[22px] text-[#1A1915] [&::-webkit-details-marker]:hidden'>
                  {faq.question}
                  <span
                    className='mt-2 h-2.5 w-2.5 shrink-0 rotate-45 border-b border-r border-[#7A5F20] transition-transform group-open:-rotate-[135deg]'
                    aria-hidden='true'
                  />
                </summary>
                <p className='text-[15px] leading-relaxed text-[#4A4740] pb-6 mb-0'>{faq.answer}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      {/* Values guide */}
      <section className='bg-[#F4F1E8]'>
        <Container maxWidth='4xl' className='py-16 sm:py-20 grid gap-6 md:grid-cols-[1fr_auto] md:items-center'>
          <div>
            <Eyebrow>A guide</Eyebrow>
            <h2 className='font-display font-medium text-[28px] sm:text-[34px] leading-tight text-[#1A1915] mb-3'>
              Bitcoin through values
            </h2>
            <p className='text-[#4A4740] mb-0'>
              Choose what matters to your board or colleagues, and get a short explanation of Bitcoin framed around it.
            </p>
          </div>
          <Link href='/values' className='btn-ink'>
            Open the guide
          </Link>
        </Container>
      </section>

      <NoteAndMinute />
    </>
  );
}
