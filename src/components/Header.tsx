'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Container } from '@/components/Container';
import { cn } from '@/lib/utils';

const navigationItems = [
  { href: '/training', label: 'Training' },
  { href: '/coaching', label: 'Coaching' },
  { href: '/accountants', label: 'For accountants' },
  { href: '/about', label: 'About' },
];

function Wordmark({ onClick }: { onClick?: () => void }) {
  return (
    <Link href='/' onClick={onClick} className='flex items-center gap-3 text-[#F4F0E6] hover:text-[#F4F0E6]'>
      <Image src='/images/logo.svg' alt='' width={30} height={30} />
      <span className='font-label text-[12px] sm:text-[13px] uppercase tracking-[0.24em]'>
        Bitcoin Treasury Solutions
      </span>
    </Link>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className='sticky top-0 z-50 w-full bg-[#0D0D0E]/95 backdrop-blur border-b border-[#2C2A25]'>
      <Container className='flex h-16 items-center justify-between gap-6'>
        <Wordmark />

        <nav className='hidden lg:flex items-center gap-8' aria-label='Main navigation'>
          {navigationItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'font-label text-[11px] uppercase tracking-[0.22em] transition-colors',
                  active ? 'text-[#F5D67A]' : 'text-[#BDB7AA] hover:text-[#F4F0E6]'
                )}
              >
                {item.label}
              </Link>
            );
          })}
          <Link href='/contact' className='btn-gold !min-h-[40px] !px-5 !text-[14px]'>
            Book a call
          </Link>
        </nav>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <button
              className='lg:hidden p-2 -mr-2 text-[#BDB7AA] hover:text-[#F4F0E6]'
              aria-label='Open navigation menu'
            >
              <Menu className='h-6 w-6' strokeWidth={1.5} />
            </button>
          </SheetTrigger>
          <SheetContent side='right' className='w-[300px] sm:w-[360px] bg-[#0D0D0E] border-l border-[#2C2A25] text-[#F4F0E6]'>
            <SheetHeader>
              <SheetTitle className='text-left text-[#F4F0E6]'>
                <Wordmark onClick={() => setOpen(false)} />
              </SheetTitle>
            </SheetHeader>
            <nav className='flex flex-col mt-6 px-4' aria-label='Mobile navigation'>
              {[...navigationItems, { href: '/research', label: 'Research' }].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={pathname === item.href ? 'page' : undefined}
                  className='font-label text-[12px] uppercase tracking-[0.22em] text-[#BDB7AA] hover:text-[#F4F0E6] py-4 border-b border-[#2C2A25]'
                >
                  {item.label}
                </Link>
              ))}
              <Link href='/contact' onClick={() => setOpen(false)} className='btn-gold mt-8'>
                Book a call
              </Link>
            </nav>
          </SheetContent>
        </Sheet>
      </Container>
    </header>
  );
}
