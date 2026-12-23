import { Container } from '@/components/Container';
import { DiamondRule } from './DiamondRule';
import { Eyebrow } from './Eyebrow';

interface MastheadProps {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  children?: React.ReactNode;
}

/** Dark page header used at the top of inner pages. */
export function Masthead({ eyebrow, title, intro, children }: MastheadProps) {
  return (
    <section className='bg-charcoal-glow text-[#F4F0E6]'>
      <Container maxWidth='5xl' className='py-20 sm:py-28 text-center'>
        <DiamondRule className='justify-center mb-8' />
        <Eyebrow tone='dark'>{eyebrow}</Eyebrow>
        <h1 className='font-display font-medium text-[40px] leading-[1.08] sm:text-[56px] text-[#F4F0E6] max-w-3xl mx-auto mb-6'>
          {title}
        </h1>
        {intro && (
          <p className='text-[17px] sm:text-lg leading-relaxed text-[#BDB7AA] max-w-2xl mx-auto mb-0'>
            {intro}
          </p>
        )}
        {children}
      </Container>
    </section>
  );
}
