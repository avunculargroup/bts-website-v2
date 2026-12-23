import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/Container';
import { DiamondRule } from '@/components/po/DiamondRule';
import { Eyebrow } from '@/components/po/Eyebrow';
import { Quote } from '@/components/po/Quote';
import { NoteAndMinute } from '@/components/po/NoteAndMinute';
import { HomePageStructuredData } from '@/components/HomePageStructuredData';

export const metadata: Metadata = pageMetadata({
  path: '/',
  title: 'Corporate Bitcoin training and coaching | Bitcoin Treasury Solutions',
  description:
    'In-house Bitcoin training and executive coaching for Australian companies, SMEs and accounting firms. Independent, tailored to each organisation, in person.',
  image: 'home',
  imageAlt: 'Bitcoin, explained in your boardroom.',
});

const principles = [
  { title: 'In person', body: 'At your offices in Melbourne, or interstate on request.' },
  { title: 'Tailored', body: 'Built around your treasury, your team and your questions.' },
  { title: 'Independent', body: 'We teach. We sell no product and give no financial advice.' },
];

const audiences = [
  {
    numeral: 'I',
    title: 'Companies and SMEs',
    body: 'You know your business, your treasury and your criteria. We bring the Bitcoin side.',
    topics: ['Treasury role', 'Governance policy', 'Purchase, storage and succession'],
    cta: 'Training for your finance team',
    href: '/training',
  },
  {
    numeral: 'II',
    title: 'Accounting firms',
    body: 'Your clients are already asking. We help your staff answer with confidence.',
    topics: ['What it is and isn’t', 'Sourced answers', 'Risks in context'],
    cta: 'Training for your firm',
    href: '/accountants',
  },
];

const directors = [
  { name: 'Carri Crawford', role: 'Executive coach', image: '/images/home/carri.png' },
  { name: 'Chris Pollard', role: 'Bitcoin specialist', image: '/images/home/chris.jpg' },
];

const offerings = [
  {
    title: 'In-house training',
    body: 'From fundamentals to self-custody, for finance teams and boards.',
    href: '/training',
  },
  {
    title: 'Executive coaching',
    body: 'One-on-one and small-team sessions as your plans develop.',
    href: '/coaching',
  },
  {
    title: 'Policy facilitation',
    body: 'We run the session where your treasury policy is drafted.',
    href: '/training#policy',
  },
];

export default function Home() {
  return (
    <>
      <HomePageStructuredData />

      {/* Hero */}
      <section className='bg-charcoal-glow text-[#F4F0E6]'>
        <Container maxWidth='5xl' className='pt-24 pb-20 sm:pt-32 sm:pb-28 text-center'>
          <DiamondRule className='justify-center mb-8' />
          <Eyebrow tone='dark'>Corporate training and executive coaching</Eyebrow>
          <h1 className='font-display font-medium text-[46px] leading-[1.04] sm:text-[72px] text-[#F4F0E6] mb-7'>
            Bitcoin, <em className='text-gold-gradient font-medium'>explained</em>
            <br className='hidden sm:block' /> in your boardroom.
          </h1>
          <p className='text-[17px] sm:text-lg leading-relaxed text-[#BDB7AA] max-w-2xl mx-auto mb-10'>
            In-house training and coaching for Australian companies and accounting firms. Small groups, plain language,
            and nothing to sell.
          </p>
          <div className='flex flex-col gap-3 sm:flex-row sm:justify-center'>
            <Link href='/contact' className='btn-gold'>
              Book a call
            </Link>
            <Link href='/training' className='btn-outline-dark'>
              See how training works
            </Link>
          </div>
        </Container>
      </section>

      {/* Principles strip */}
      <section className='bg-[#FAFAF8] border-b border-[#E8E3D6]'>
        <Container maxWidth='6xl' className='grid gap-8 py-12 sm:grid-cols-3 sm:gap-0'>
          {principles.map((p, i) => (
            <div key={p.title} className={i > 0 ? 'sm:border-l sm:border-[#E8E3D6] sm:pl-10' : 'sm:pr-10'}>
              <h2 className='font-label text-[11px] uppercase tracking-[0.24em] text-[#7A5F20] mb-2'>{p.title}</h2>
              <p className='text-[15px] text-[#4A4740] mb-0'>{p.body}</p>
            </div>
          ))}
        </Container>
      </section>

      {/* Audiences */}
      <section className='bg-[#FAFAF8]'>
        <Container maxWidth='6xl' className='py-20 sm:py-28'>
          <div className='text-center mb-14'>
            <Eyebrow>Who we work with</Eyebrow>
            <h2 className='font-display font-medium text-[34px] sm:text-[44px] leading-tight text-[#1A1915] mb-0'>
              For the people who answer for the decision
            </h2>
          </div>
          <div className='grid gap-6 md:grid-cols-2'>
            {audiences.map((a) => (
              <article key={a.title} className='bg-white border border-[#E8E3D6] rounded-[2px] p-8 sm:p-10 flex flex-col'>
                <p className='font-display italic text-[28px] text-[#7A5F20] mb-4' aria-hidden='true'>
                  {a.numeral}
                </p>
                <h3 className='font-display font-medium text-[30px] text-[#1A1915] mb-3'>{a.title}</h3>
                <p className='text-[#4A4740] mb-6'>{a.body}</p>
                <p className='text-[13px] text-[#6B6860] tracking-wide mb-8'>{a.topics.join(' · ')}</p>
                <Link href={a.href} className='link-underline-gold mt-auto self-start'>
                  {a.cta}
                </Link>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <Quote
        quote='A lot of our clients have asked us about Bitcoin, what our opinion is, what we know about it. It came at a really good time, meeting the Bitcoin Treasury Solutions team.'
        name='Sevan Tuna'
        role='Managing Director, Alexander Spencer'
      />

      {/* How we work */}
      <section className='bg-[#FAFAF8]'>
        <Container maxWidth='6xl' className='py-20 sm:py-28 grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:items-center'>
          <div className='grid grid-cols-2 gap-6 sm:gap-10 max-w-md mx-auto lg:mx-0'>
            {directors.map((d) => (
              <figure key={d.name} className='m-0 text-center'>
                <Image
                  src={d.image}
                  alt={`Portrait of ${d.name}`}
                  width={320}
                  height={320}
                  className='mx-auto w-full max-w-[200px] aspect-square rounded-full object-cover ring-1 ring-[#C9A84C] ring-offset-4 ring-offset-[#FAFAF8]'
                />
                <figcaption className='mt-5'>
                  <span className='block font-display font-medium text-[22px] text-[#1A1915]'>{d.name}</span>
                  <span className='block font-label text-[10px] uppercase tracking-[0.22em] text-[#7A5F20] mt-1'>
                    {d.role}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
          <div>
            <Eyebrow>How we work</Eyebrow>
            <h2 className='font-display font-medium text-[34px] sm:text-[44px] leading-tight text-[#1A1915] mb-5'>
              Training, coaching and facilitation
            </h2>
            <p className='text-[#4A4740] mb-10'>
              Taught by Carri Crawford, with 20 years coaching executives, and Chris Pollard, a technologist and Bitcoin
              specialist.
            </p>
            <ul className='list-none p-0 m-0 border-t border-[#E8E3D6]'>
              {offerings.map((o) => (
                <li key={o.title} className='m-0 border-b border-[#E8E3D6]'>
                  <Link href={o.href} className='group flex items-start justify-between gap-6 py-6 text-[#1A1915] hover:text-[#1A1915]'>
                    <span>
                      <span className='block font-display font-medium text-[24px] mb-1'>{o.title}</span>
                      <span className='block text-[15px] text-[#4A4740]'>{o.body}</span>
                    </span>
                    <ArrowRight
                      className='mt-2 h-5 w-5 shrink-0 text-[#7A5F20] transition-transform group-hover:translate-x-1'
                      strokeWidth={1.5}
                      aria-hidden='true'
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <NoteAndMinute />
    </>
  );
}
