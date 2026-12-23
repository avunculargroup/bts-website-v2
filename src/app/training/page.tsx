import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import Link from 'next/link';
import { Container } from '@/components/Container';
import { Masthead } from '@/components/po/Masthead';
import { Eyebrow } from '@/components/po/Eyebrow';
import { DiamondRule } from '@/components/po/DiamondRule';
import { EnquiryForm } from '@/components/po/EnquiryForm';
import { generateBreadcrumbSchema } from '@/lib/structured-data';
import { site } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  path: '/training',
  title: 'In-house Bitcoin training',
  description:
    "In-person Bitcoin training for finance teams and boards, tailored to your organisation: how it works, custody, accounting and governance in Australia.",
  image: 'training',
  imageAlt: 'Training built around your finance team.',
});

const topics = [
  {
    numeral: 'i.',
    title: 'The network and the asset',
    body: 'What Bitcoin is, how it settles, and what it is not.',
  },
  {
    numeral: 'ii.',
    title: 'Accepting and storing',
    body: 'Receiving bitcoin as a business, and the choice between a custodian and holding it yourself.',
  },
  {
    numeral: 'iii.',
    title: 'Self-custody in practice',
    body: 'Keys, multi-signature set-ups and succession, for the people who will sign.',
  },
  {
    numeral: 'iv.',
    title: 'Governance and reporting',
    body: 'Treasury policy, accounting treatment and disclosure, with Australian sources.',
  },
];

const examples = [
  {
    title: 'A half-day session',
    body: 'For a CFO and finance team, or a board, at your offices. We cover what matters most to you and leave time for your own case.',
  },
  {
    title: 'A series of coaching sessions',
    body: 'One-on-one or small-group meetings over several weeks, as your questions and plans develop.',
  },
];

export default function TrainingPage() {
  const breadcrumb = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Training', url: '/training' },
  ]);

  return (
    <>
      <script type='application/ld+json' dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />

      <Masthead
        eyebrow='In-house training'
        title='Training built around your finance team.'
        intro='We start from what your people already know about treasury and risk, and teach the Bitcoin they need, at your offices.'
      />

      {/* What sessions can cover */}
      <section className='bg-[#FAFAF8]'>
        <Container maxWidth='6xl' className='py-20 sm:py-28'>
          <div className='max-w-2xl mb-14'>
            <Eyebrow>What sessions can cover</Eyebrow>
            <h2 className='font-display font-medium text-[34px] sm:text-[44px] leading-tight text-[#1A1915] mb-5'>
              Every engagement is tailored to your organisation
            </h2>
            <p className='text-[#4A4740] mb-0'>
              There is no fixed course. We talk with you first, then build the sessions around your treasury, your team
              and the questions they are being asked. These are the areas we most often draw on.
            </p>
          </div>
          <div className='grid gap-px bg-[#E8E3D6] border border-[#E8E3D6] sm:grid-cols-2'>
            {topics.map((t) => (
              <div key={t.title} className='bg-white p-8 sm:p-10'>
                <p className='font-display italic text-[22px] text-[#7A5F20] mb-3' aria-hidden='true'>
                  {t.numeral}
                </p>
                <h3 className='font-display font-medium text-[26px] text-[#1A1915] mb-2'>{t.title}</h3>
                <p className='text-[15px] text-[#4A4740] mb-0'>{t.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Examples and quote */}
      <section className='bg-[#F4F1E8]'>
        <Container maxWidth='6xl' className='py-20 sm:py-28 grid gap-14 lg:grid-cols-[1.2fr_1fr] lg:gap-20'>
          <div>
            <Eyebrow>For example</Eyebrow>
            <h2 className='font-display font-medium text-[34px] sm:text-[40px] leading-tight text-[#1A1915] mb-10'>
              What an engagement can look like
            </h2>
            <div className='space-y-8'>
              {examples.map((e) => (
                <div key={e.title} className='border-l-2 border-[#C9A84C] pl-6'>
                  <h3 className='font-display font-medium text-[24px] text-[#1A1915] mb-2'>{e.title}</h3>
                  <p className='text-[15px] text-[#4A4740] mb-0'>{e.body}</p>
                </div>
              ))}
            </div>
            <p className='text-[15px] text-[#4A4740] mt-10 mb-0'>
              Coaching for directors and senior leaders is described on the{' '}
              <Link href='/coaching' className='link-underline-gold'>
                coaching page
              </Link>
              .
            </p>
          </div>
          <figure className='m-0 self-center bg-[#0D0D0E] rounded-[2px] p-10 sm:p-12'>
            <blockquote className='m-0'>
              <p className='font-display italic font-medium text-[24px] leading-[1.4] text-[#F4F0E6] mb-8'>
                &ldquo;The workshop will further my business/SMSF confidence in investing in bitcoin. It will help me to
                ride out the market volatility. Well presented with much knowledge gained.&rdquo;
              </p>
            </blockquote>
            <DiamondRule className='mb-5' width='sm' />
            <figcaption className='text-sm text-[#BDB7AA]'>
              <span className='font-semibold text-[#F4F0E6]'>Lochlan McNally</span>
              <span aria-hidden='true'> · </span>
              Manager, Budget and Finance, Mining and Automotive Skills Alliance
            </figcaption>
          </figure>
        </Container>
      </section>

      {/* Policy facilitation */}
      <section id='policy' className='bg-[#FAFAF8] scroll-mt-20'>
        <Container maxWidth='4xl' className='py-20 sm:py-24 text-center'>
          <Eyebrow>Policy facilitation</Eyebrow>
          <h2 className='font-display font-medium text-[34px] sm:text-[40px] leading-tight text-[#1A1915] mb-5'>
            We run the session where your treasury policy is drafted
          </h2>
          <p className='text-[#4A4740] max-w-2xl mx-auto mb-0'>
            When your leadership team is ready to write a Bitcoin treasury policy, we facilitate the working session: the
            purpose, the limits and approvals, custody and who holds which responsibility, and how it will be reported and
            reviewed. Your team makes the decisions. We make sure the right questions are on the table.
          </p>
        </Container>
      </section>

      {/* Enquiry */}
      <section id='enquire' className='bg-charcoal-glow scroll-mt-20'>
        <Container maxWidth='4xl' className='py-20 sm:py-28'>
          <div className='text-center mb-12'>
            <DiamondRule className='justify-center mb-8' />
            <h2 className='font-display font-medium text-[34px] sm:text-[44px] leading-tight text-[#F4F0E6] mb-4'>
              Tell us about your team
            </h2>
            <p className='text-[#BDB7AA] mb-0'>
              We will reply to arrange a short call. Prefer to talk now?{' '}
              <a
                href={site.bookingUrl}
                target='_blank'
                rel='noopener noreferrer'
                className='text-[#F5D67A] underline underline-offset-4 hover:text-[#F4F0E6]'
              >
                Pick a time for a 30-minute call
              </a>
              .
            </p>
          </div>
          <EnquiryForm defaultType='In-house training' />
        </Container>
      </section>
    </>
  );
}
