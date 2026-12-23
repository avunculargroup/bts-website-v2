import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { Container } from '@/components/Container';
import { Masthead } from '@/components/po/Masthead';
import { Eyebrow } from '@/components/po/Eyebrow';
import { DiamondRule } from '@/components/po/DiamondRule';
import { EnquiryForm } from '@/components/po/EnquiryForm';
import { VideoEmbed } from '@/components/po/VideoEmbed';
import { generateBreadcrumbSchema, generateVideoSchema } from '@/lib/structured-data';
import { site } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  path: '/accountants',
  title: 'Bitcoin training for accounting firms',
  description:
    "In-house Bitcoin training for accounting firms whose clients are asking about it: what Bitcoin is and isn't, sourced answers, and the risks in context.",
  image: 'accountants',
  imageAlt: 'Your clients are already asking about Bitcoin.',
});

const areas = [
  {
    numeral: 'I',
    title: 'What it is and isn’t',
    body: 'A clear picture of the network and the asset, so your staff can explain it without overstating or dismissing it.',
  },
  {
    numeral: 'II',
    title: 'Sourced answers',
    body: 'The common client questions on tax, record keeping and custody, answered with Australian sources your team can check.',
  },
  {
    numeral: 'III',
    title: 'Risks in context',
    body: 'Volatility, custody failures and scams, set against how clients actually hold bitcoin, so the conversation stays grounded.',
  },
];

export default function AccountantsPage() {
  const breadcrumb = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'For accountants', url: '/accountants' },
  ]);
  const video = generateVideoSchema({
    name: 'Carri Crawford discusses Bitcoin with Sevan Tuna of Alexander Spencer',
    description:
      'Carri Crawford of Bitcoin Treasury Solutions talks with Sevan Tuna, Managing Director of Alexander Spencer, an accounting firm in Camberwell, about Bitcoin and client questions.',
    videoId: 'Bphcovq_VUk',
  });

  return (
    <>
      <script type='application/ld+json' dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type='application/ld+json' dangerouslySetInnerHTML={{ __html: JSON.stringify(video) }} />

      <Masthead
        eyebrow='For accounting firms'
        title='Your clients are already asking about Bitcoin.'
        intro='We train your staff to answer with confidence: what it is, what the sources say, and where the risks sit.'
      />

      <section className='bg-[#FAFAF8]'>
        <Container maxWidth='6xl' className='py-20 sm:py-28'>
          <div className='max-w-2xl mb-14'>
            <Eyebrow>What a session covers</Eyebrow>
            <h2 className='font-display font-medium text-[34px] sm:text-[44px] leading-tight text-[#1A1915] mb-5'>
              Built for the questions that reach your desk
            </h2>
            <p className='text-[#4A4740] mb-0'>
              Every firm is different, so we shape the session around your clients and your staff. These are the areas
              we usually start from.
            </p>
          </div>
          <div className='grid gap-6 md:grid-cols-3'>
            {areas.map((a) => (
              <article key={a.title} className='bg-white border border-[#E8E3D6] rounded-[2px] p-8'>
                <p className='font-display italic text-[24px] text-[#7A5F20] mb-3' aria-hidden='true'>
                  {a.numeral}
                </p>
                <h3 className='font-display font-medium text-[24px] text-[#1A1915] mb-3'>{a.title}</h3>
                <p className='text-[15px] text-[#4A4740] mb-0'>{a.body}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className='bg-charcoal-glow'>
        <Container maxWidth='6xl' className='py-20 sm:py-28 grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:items-center'>
          <VideoEmbed videoId='Bphcovq_VUk' title='Carri Crawford discusses Bitcoin with Sevan Tuna of Alexander Spencer' />
          <figure className='m-0'>
            <blockquote className='m-0'>
              <p className='font-display italic font-medium text-[26px] leading-[1.35] text-[#F4F0E6] mb-8'>
                &ldquo;A lot of our clients have asked us about Bitcoin, what our opinion is, what we know about it. It came
                at a really good time, meeting the Bitcoin Treasury Solutions team.&rdquo;
              </p>
            </blockquote>
            <DiamondRule className='mb-5' width='sm' />
            <figcaption className='text-sm text-[#BDB7AA]'>
              <span className='font-semibold text-[#F4F0E6]'>Sevan Tuna</span>
              <span aria-hidden='true'> · </span>
              Managing Director, Alexander Spencer
            </figcaption>
          </figure>
        </Container>
      </section>

      <section id='enquire' className='bg-[#F4F1E8] scroll-mt-20'>
        <Container maxWidth='4xl' className='py-20 sm:py-28'>
          <div className='text-center mb-12'>
            <Eyebrow>Training for your firm</Eyebrow>
            <h2 className='font-display font-medium text-[34px] sm:text-[44px] leading-tight text-[#1A1915] mb-4'>
              Tell us about your firm
            </h2>
            <p className='text-[#4A4740] mb-0'>
              We will reply to arrange a short call. Prefer to talk now?{' '}
              <a href={site.bookingUrl} target='_blank' rel='noopener noreferrer' className='link-underline-gold'>
                Pick a time for a 30-minute call
              </a>
              .
            </p>
          </div>
          <EnquiryForm tone='light' defaultType='Training for an accounting firm' />
        </Container>
      </section>
    </>
  );
}
