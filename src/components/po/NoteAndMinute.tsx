import { Container } from '@/components/Container';
import { Eyebrow } from './Eyebrow';
import { TreasuryNoteSignup } from './TreasuryNoteSignup';
import { MinuteWaitlist } from './MinuteWaitlist';

/** Parchment band with The Treasury Note sign-up and the Minute alpha waitlist. */
export function NoteAndMinute() {
  return (
    <section id='treasury-note' className='bg-[#F4F1E8] scroll-mt-20'>
      <Container maxWidth='6xl' className='py-20 sm:py-24 grid gap-14 lg:grid-cols-2 lg:gap-20'>
        <div>
          <Eyebrow>The Treasury Note</Eyebrow>
          <h2 className='font-display font-medium text-[32px] leading-tight text-[#1A1915] mb-4'>
            The week&rsquo;s Bitcoin news, for Australian finance teams.
          </h2>
          <p className='text-[#4A4740] mb-8'>A free letter on Tuesdays. Short, sourced and plain.</p>
          <TreasuryNoteSignup />
        </div>
        <div id='minute' className='scroll-mt-20 lg:border-l lg:border-[#D9D3C3] lg:pl-20'>
          <Eyebrow>Now in alpha</Eyebrow>
          <h2 className='font-display font-medium text-[32px] leading-tight text-[#1A1915] mb-4'>Minute</h2>
          <p className='text-[#4A4740] mb-8'>
            A daily brief for finance teams that hold bitcoin. We are opening it to a small group first.
          </p>
          <MinuteWaitlist />
        </div>
      </Container>
    </section>
  );
}
