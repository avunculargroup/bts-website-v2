import { cn } from '@/lib/utils';

interface DiamondRuleProps {
  className?: string;
  /** Width of each line either side of the diamond. */
  width?: 'sm' | 'md' | 'lg';
}

const widths = { sm: 'w-10', md: 'w-16', lg: 'w-24' };

/** Thin gold rule that fades out each side, with a small diamond in the middle. */
export function DiamondRule({ className, width = 'md' }: DiamondRuleProps) {
  return (
    <div className={cn('flex items-center gap-3', className)} aria-hidden='true'>
      <span className={cn('h-px bg-linear-to-l from-[#C9A84C] to-transparent', widths[width])} />
      <span className='h-[7px] w-[7px] rotate-45 bg-[#C9A84C]' />
      <span className={cn('h-px bg-linear-to-r from-[#C9A84C] to-transparent', widths[width])} />
    </div>
  );
}
