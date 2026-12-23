import Link from 'next/link';
import Image from 'next/image';
import { Container } from '@/components/Container';
import { DiamondRule } from '@/components/po/DiamondRule';
import { legalLine, site } from '@/lib/site';

const columns = [
  {
    heading: 'Work with us',
    links: [
      { href: '/training', label: 'Training' },
      { href: '/coaching', label: 'Coaching' },
      { href: '/accountants', label: 'For accountants' },
      { href: '/contact', label: 'Contact' },
    ],
  },
  {
    heading: 'Read',
    links: [
      { href: '/research', label: 'Research' },
      { href: '/#treasury-note', label: 'The Treasury Note' },
      { href: '/#minute', label: 'Minute alpha' },
      { href: '/about', label: 'About' },
    ],
  },
  {
    heading: 'Follow',
    links: [
      { href: 'https://www.linkedin.com/company/btreasury/', label: 'LinkedIn', external: true },
      { href: 'https://www.youtube.com/channel/UCfl6Ad-fNMLXRAN7rAGuTlQ', label: 'YouTube', external: true },
      { href: 'https://x.com/btreasuryau', label: 'X', external: true },
    ],
  },
];

export function Footer() {
  return (
    <footer className='bg-[#0D0D0E] text-[#BDB7AA] border-t border-[#2C2A25]'>
      <Container className='py-16'>
        <div className='grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]'>
          <div>
            <Link href='/' className='flex items-center gap-3 text-[#F4F0E6] hover:text-[#F4F0E6] mb-5'>
              <Image src='/images/logo.svg' alt='' width={30} height={30} />
              <span className='font-label text-[12px] uppercase tracking-[0.24em]'>Bitcoin Treasury Solutions</span>
            </Link>
            <p className='text-sm leading-relaxed mb-4 max-w-xs'>
              Corporate Bitcoin training and executive coaching, from Melbourne.
            </p>
            <a href={`mailto:${site.email}`} className='text-sm text-[#F4F0E6] hover:text-[#F5D67A]'>
              {site.email}
            </a>
          </div>
          {columns.map((col) => (
            <div key={col.heading}>
              <h2 className='font-label text-[10.5px] uppercase tracking-[0.24em] text-[#D8B65E] mb-5'>{col.heading}</h2>
              <ul className='list-none p-0 m-0 space-y-3'>
                {col.links.map((link) => (
                  <li key={link.href} className='m-0'>
                    {'external' in link && link.external ? (
                      <a
                        href={link.href}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='text-sm text-[#BDB7AA] hover:text-[#F4F0E6]'
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link href={link.href} className='text-sm text-[#BDB7AA] hover:text-[#F4F0E6]'>
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <DiamondRule className='justify-center my-12' width='lg' />

        <div className='flex flex-col gap-4 text-[13px] text-[#A9A396] md:flex-row md:items-start md:justify-between'>
          <p className='m-0 max-w-2xl leading-relaxed'>
            {legalLine} Suite 513, 585 Little Collins Street, Melbourne VIC 3000. General information only. Nothing on
            this site is financial, legal or tax advice.
          </p>
          <div className='flex gap-6 shrink-0'>
            <Link href='/privacy' className='text-[#A9A396] hover:text-[#F4F0E6]'>
              Privacy
            </Link>
            <Link href='/terms' className='text-[#A9A396] hover:text-[#F4F0E6]'>
              Terms
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
