import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import Image from 'next/image';
import { Container } from '@/components/Container';
import { Masthead } from '@/components/po/Masthead';
import { Eyebrow } from '@/components/po/Eyebrow';
import { GoldRule } from '@/components/po/GoldRule';
import { EnquiryForm } from '@/components/po/EnquiryForm';
import { generateBreadcrumbSchema } from '@/lib/structured-data';
import { site } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  path: '/coaching',
  title: 'Executive coaching on Bitcoin',
  description:
    "One-on-one and small-group coaching on Bitcoin for directors and senior leaders, with Carri Crawford. Private, in person and at your pace.",
  image: 'coaching',
  imageAlt: 'A private place to work through Bitcoin.',
});

const reasons = [
  {
    title: 'Before a board conversation',
    body: 'Work through the questions your board is likely to ask, and what a sensible answer looks like for your organisation.',
  },
  {
    title: 'While a decision is forming',
    body: 'Test your thinking on treasury, custody and governance with people who know the subject, privately.',
  },
  {
    title: 'As the topic moves',
    body: 'Keep up with changes in regulation, accounting and the network without having to follow them daily.',
  },
];

export default function CoachingPage() {
  const breadcrumb = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Coaching', url: '/coaching' },
  ]);

  return (
    <>
      <script type='application/ld+json' dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />

      <Masthead
        eyebrow='Executive coaching'
        title='A private place to work through Bitcoin.'
        intro='One-on-one or small-group sessions for directors and senior leaders, over a series of meetings at your pace.'
      />

      <section className='bg-[#FAFAF8]'>
        <Container maxWidth='6xl' className='py-20 sm:py-28'>
          <div className='max-w-2xl mb-14'>
            <Eyebrow>When leaders come to us</Eyebrow>
            <h2 className='font-display font-medium text-[34px] sm:text-[44px] leading-tight text-[#1A1915] mb-0'>
              Coaching fits around the decision in front of you
            </h2>
          </div>
          <div className='grid gap-6 md:grid-cols-3'>
            {reasons.map((r) => (
              <article key={r.title} className='bg-white border border-[#E8E3D6] rounded-[2px] p-8'>
                <h3 className='font-display font-medium text-[24px] text-[#1A1915] mb-3'>{r.title}</h3>
                <p className='text-[15px] text-[#4A4740] mb-0'>{r.body}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className='bg-[#F4F1E8]'>
        <Container
          maxWidth='6xl'
          className='py-20 sm:py-24 grid gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16 md:items-center'
        >
          <figure className='m-0 max-w-md mx-auto w-full md:max-w-none'>
            <Image
              src='/images/coaching/carri-presenting.jpg'
              alt='Carri Crawford presenting to an audience, pointing to a slide'
              width={1200}
              height={1500}
              sizes='(min-width: 768px) 40vw, 100vw'
              className='w-full aspect-[4/5] object-cover rounded-[2px]'
            />
            <figcaption className='mt-3 font-label text-[10px] uppercase tracking-[0.22em] text-[#7A5F20]'>
              Carri Crawford presenting
            </figcaption>
          </figure>
          <div>
            <Eyebrow>How it works</Eyebrow>
            <h2 className='font-display font-medium text-[32px] sm:text-[40px] leading-tight text-[#1A1915] mb-6'>
              Coaching with Carri Crawford
            </h2>
            <div className='space-y-5 text-[#4A4740]'>
              <p>
                Carri Crawford began her career in finance, and now coaches leaders and technical experts to communicate
                clearly and with confidence, whether they are speaking to a board, investors or their own team. She has been
                part of the Bitcoin space and understands it well, so sessions cover what you need to know about Bitcoin and
                how to explain it to the people you answer to.
              </p>
              <p>
                We agree the number and rhythm of sessions with you at the start. We meet in person in Melbourne, and
                interstate on request.
              </p>
              <p className='mb-0'>
                We teach and we listen. We do not sell products or tell you what to buy, and nothing we say is financial
                advice.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section id='enquire' className='bg-charcoal-glow scroll-mt-20'>
        <Container maxWidth='4xl' className='py-20 sm:py-28'>
          <div className='text-center mb-12'>
            <GoldRule className='justify-center mb-8' />
            <h2 className='font-display font-medium text-[34px] sm:text-[44px] leading-tight text-[#F4F0E6] mb-4'>
              Start with a conversation
            </h2>
            <p className='text-[#BDB7AA] mb-0'>
              Tell us a little about what you are working on, or{' '}
              <a
                href={site.bookingUrl}
                target='_blank'
                rel='noopener noreferrer'
                className='text-[#F5D67A] underline underline-offset-4 hover:text-[#F4F0E6]'
              >
                pick a time for a 30-minute call
              </a>
              .
            </p>
          </div>
          <EnquiryForm defaultType='Executive coaching' />
        </Container>
      </section>
    </>
  );
}
