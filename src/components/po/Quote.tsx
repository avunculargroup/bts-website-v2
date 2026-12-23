import { Container } from '@/components/Container';
import { DiamondRule } from './DiamondRule';

interface QuoteProps {
  quote: string;
  name: string;
  role: string;
  tone?: 'dark' | 'light';
}

/** A client's words, set large. */
export function Quote({ quote, name, role, tone = 'dark' }: QuoteProps) {
  const dark = tone === 'dark';
  return (
    <section className={dark ? 'bg-charcoal-glow' : 'bg-[#F4F1E8]'}>
      <Container maxWidth='4xl' className='py-20 sm:py-24 text-center'>
        <figure className='m-0'>
          <blockquote className='m-0'>
            <p
              className={`font-display italic font-medium text-[26px] leading-[1.35] sm:text-[34px] mb-8 ${
                dark ? 'text-[#F4F0E6]' : 'text-[#1A1915]'
              }`}
            >
              &ldquo;{quote}&rdquo;
            </p>
          </blockquote>
          <DiamondRule className='justify-center mb-5' width='sm' />
          <figcaption className={`text-sm ${dark ? 'text-[#BDB7AA]' : 'text-[#4A4740]'}`}>
            <span className={`font-semibold ${dark ? 'text-[#F4F0E6]' : 'text-[#1A1915]'}`}>{name}</span>
            <span aria-hidden='true'> · </span>
            {role}
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}
