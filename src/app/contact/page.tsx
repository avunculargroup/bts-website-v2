import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { Container } from '@/components/Container';
import { Masthead } from '@/components/po/Masthead';
import { Eyebrow } from '@/components/po/Eyebrow';
import { EnquiryForm } from '@/components/po/EnquiryForm';
import { generateBreadcrumbSchema } from '@/lib/structured-data';
import { site } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  path: '/contact',
  title: 'Contact and enquiries',
  description:
    "Enquire about in-house Bitcoin training, executive coaching or policy facilitation with Bitcoin Treasury Solutions in Melbourne, or book a 30-minute call.",
  image: 'contact',
  imageAlt: 'Start with a conversation.',
});

export default function ContactPage() {
  const breadcrumb = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Contact', url: '/contact' },
  ]);

  return (
    <>
      <script type='application/ld+json' dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />

      <Masthead
        eyebrow='Contact'
        title='Start with a conversation.'
        intro='Tell us about your organisation and what you would like to cover, and we will arrange a short call.'
      />

      <section className='bg-[#FAFAF8]'>
        <Container maxWidth='6xl' className='py-20 sm:py-28 grid gap-14 lg:grid-cols-[1.5fr_1fr] lg:gap-20'>
          <div>
            <Eyebrow>Send an enquiry</Eyebrow>
            <h2 className='font-display font-medium text-[32px] sm:text-[38px] leading-tight text-[#1A1915] mb-10'>
              What can we help with?
            </h2>
            <EnquiryForm tone='light' defaultType='Not sure yet' />
          </div>
          <aside className='lg:border-l lg:border-[#E8E3D6] lg:pl-14 space-y-10'>
            <div>
              <h2 className='font-label text-[11px] uppercase tracking-[0.24em] text-[#7A5F20] mb-3'>Book a call</h2>
              <p className='text-[15px] text-[#4A4740] mb-3'>Prefer to talk first? Pick a time for 30 minutes with Carri.</p>
              <a href={site.bookingUrl} target='_blank' rel='noopener noreferrer' className='link-underline-gold'>
                Choose a time
              </a>
            </div>
            <div>
              <h2 className='font-label text-[11px] uppercase tracking-[0.24em] text-[#7A5F20] mb-3'>Email</h2>
              <a href={`mailto:${site.email}`} className='link-underline-gold'>
                {site.email}
              </a>
            </div>
            <div>
              <h2 className='font-label text-[11px] uppercase tracking-[0.24em] text-[#7A5F20] mb-3'>Office</h2>
              <address className='not-italic text-[15px] text-[#4A4740] leading-relaxed'>
                Suite 513, 585 Little Collins Street
                <br />
                Melbourne VIC 3000
              </address>
              <p className='text-[15px] text-[#4A4740] mt-3 mb-0'>We come to your offices, and interstate on request.</p>
            </div>
          </aside>
        </Container>
      </section>
    </>
  );
}
