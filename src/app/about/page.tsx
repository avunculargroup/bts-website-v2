import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/Container';
import { Masthead } from '@/components/po/Masthead';
import { Eyebrow } from '@/components/po/Eyebrow';
import { GoldRule } from '@/components/po/GoldRule';
import { generateBreadcrumbSchema } from '@/lib/structured-data';

export const metadata: Metadata = pageMetadata({
  path: '/about',
  title: 'About Carri Crawford and Chris Pollard',
  description:
    "Bitcoin Treasury Solutions is a Melbourne Bitcoin education business run by Carri Crawford and Chris Pollard. Independent, in person, and no financial advice.",
  image: 'about',
  imageAlt: 'Two directors, one subject, and nothing to sell.',
});

const principles = [
  {
    title: 'We teach, we do not sell',
    body: 'We sell no product and give no financial advice. Our job is to help your people understand Bitcoin well enough to make their own decisions.',
  },
  {
    title: 'Careful by nature',
    body: 'We are risk-averse, and we say so. We talk about what can go wrong as plainly as what Bitcoin is for.',
  },
  {
    title: 'In person',
    body: 'Trust is earned face to face. We are based in Melbourne, work at your offices, and travel interstate on request.',
  },
];

const directors = [
  {
    id: 'carri',
    name: 'Carri Crawford',
    title: 'Director and executive coach',
    image: '/images/about/carri.jpg',
    imageClass: 'object-top',
    linkedin: 'https://www.linkedin.com/in/carolyn-carri-crawford-38305a5/',
    bio: 'Carri began her career in financial markets and has spent more than 30 years coaching leaders and technical experts to communicate clearly and with confidence. She has run companies with tight controls, knows how finance teams think and understands the Bitcoin space well.',
  },
  {
    id: 'chris',
    name: 'Chris Pollard',
    title: 'Director and Bitcoin specialist',
    image: '/images/about/chris.jpg',
    imageClass: 'object-center',
    linkedin: 'https://www.linkedin.com/in/chris-pollard-au/',
    bio: 'Chris brings deep technology expertise and years of Bitcoin study. He covers how the network works, custody and security, and how organisations can hold and account for bitcoin.',
  },
];

export default function AboutPage() {
  const breadcrumb = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'About', url: '/about' },
  ]);

  return (
    <>
      <script type='application/ld+json' dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />

      <Masthead
        eyebrow='About us'
        title='Two directors, one subject, and nothing to sell.'
        intro='Bitcoin Treasury Solutions teaches Australian companies and accounting firms how Bitcoin works and what it means for them.'
      />

      <section className='bg-[#FAFAF8]'>
        <Container maxWidth='6xl' className='py-20 sm:py-28 grid gap-14 lg:grid-cols-2 lg:items-center'>
          <div>
            <Eyebrow>Our story</Eyebrow>
            <h2 className='font-display font-medium text-[34px] sm:text-[42px] leading-tight text-[#1A1915] mb-6'>
              A communication coach and a technologist
            </h2>
            <div className='space-y-5 text-[#4A4740]'>
              <p>
                Carri began her career in finance and has spent more than 30 years coaching leaders to communicate clearly.
                Chris brings deep technology
                expertise and years of Bitcoin study. Together they teach finance leaders how Bitcoin works and what it
                means for their organisation.
              </p>
              <p className='mb-0'>
                We are a Melbourne business and we work in person. We come to your offices, take the time to understand
                your team, and make sure every person in the room feels heard.
              </p>
            </div>
          </div>
          <Image
            src='/images/about/meeting.jpg'
            alt='A meeting around a boardroom table'
            width={900}
            height={600}
            sizes='(min-width: 1200px) 1104px, 100vw'
            className='w-full aspect-[3/2] object-cover rounded-[2px]'
          />
        </Container>
      </section>

      <section className='bg-charcoal-glow'>
        <Container maxWidth='6xl' className='py-20 sm:py-28'>
          <div className='text-center mb-14'>
            <GoldRule className='justify-center mb-8' />
            <Eyebrow tone='dark'>How we work</Eyebrow>
            <h2 className='font-display font-medium text-[34px] sm:text-[42px] leading-tight text-[#F4F0E6] mb-0'>
              What you can expect from us
            </h2>
          </div>
          <div className='grid gap-6 md:grid-cols-3'>
            {principles.map((p) => (
              <article key={p.title} className='border border-[#2C2A25] rounded-[2px] p-8'>
                <h3 className='font-display font-medium text-[24px] text-[#F4F0E6] mb-3'>{p.title}</h3>
                <p className='text-[15px] text-[#BDB7AA] mb-0'>{p.body}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className='bg-[#FAFAF8]'>
        <Container maxWidth='6xl' className='py-20 sm:py-28'>
          <Eyebrow>Directors</Eyebrow>
          <h2 className='font-display font-medium text-[34px] sm:text-[42px] leading-tight text-[#1A1915] mb-12'>
            Who you will work with
          </h2>
          <div className='grid gap-10 md:grid-cols-2'>
            {directors.map((d) => (
              <article key={d.id} id={d.id} className='scroll-mt-20'>
                <Image
                  src={d.image}
                  alt={`${d.name}, ${d.title}`}
                  width={700}
                  height={700}
                  sizes='(min-width: 1200px) 532px, (min-width: 768px) 50vw, 100vw'
                  className={`w-full aspect-[4/3] object-cover rounded-[2px] mb-6 ${d.imageClass}`}
                />
                <h3 className='font-display font-medium text-[28px] text-[#1A1915] mb-1'>{d.name}</h3>
                <p className='font-label text-[10.5px] uppercase tracking-[0.22em] text-[#7A5F20] mb-4'>{d.title}</p>
                <p className='text-[15px] text-[#4A4740] mb-4'>{d.bio}</p>
                <a href={d.linkedin} target='_blank' rel='noopener noreferrer' className='link-underline-gold text-sm'>
                  LinkedIn
                </a>
              </article>
            ))}
          </div>
          <div className='mt-16 text-center'>
            <Link href='/contact' className='btn-ink'>
              Book a call
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
