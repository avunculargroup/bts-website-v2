import { cn } from '@/lib/utils';
import { GoldBlock } from './GoldBlock';

interface GoldRuleProps {
  className?: string;
  /** Width of each line either side of the block. */
  width?: 'sm' | 'md' | 'lg';
}

const widths = { sm: 'w-10', md: 'w-16', lg: 'w-24' };

/** Thin gold rule that fades out each side, with the solid gold block in the middle. */
export function GoldRule({ className, width = 'md' }: GoldRuleProps) {
  return (
    <div className={cn('flex items-center gap-3.5', className)} aria-hidden='true'>
      <span className={cn('h-px bg-linear-to-l from-[#C9A84C] to-transparent', widths[width])} />
      <GoldBlock size={width === 'sm' ? 22 : 30} />
      <span className={cn('h-px bg-linear-to-r from-[#C9A84C] to-transparent', widths[width])} />
    </div>
  );
}
