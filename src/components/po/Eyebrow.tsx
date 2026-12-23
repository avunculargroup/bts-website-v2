import { cn } from '@/lib/utils';

interface EyebrowProps {
  children: React.ReactNode;
  tone?: 'dark' | 'light';
  className?: string;
  as?: 'p' | 'span' | 'h2';
}

/** Small letterspaced label above a heading. */
export function Eyebrow({ children, tone = 'light', className, as: Tag = 'p' }: EyebrowProps) {
  return (
    <Tag
      className={cn(
        'font-label text-[11px] uppercase tracking-[0.26em] mb-4',
        tone === 'dark' ? 'text-[#D8B65E]' : 'text-[#7A5F20]',
        className
      )}
    >
      {children}
    </Tag>
  );
}
