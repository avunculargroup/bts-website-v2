'use client';

import { type Value } from '@/lib/values-data';
import { cn } from '@/lib/utils';

interface ValueCardProps {
  value: Value;
  isSelected: boolean;
  onToggle: () => void;
}

export function ValueCard({ value, isSelected, onToggle }: ValueCardProps) {
  const Icon = value.icon;

  return (
    <button
      type='button'
      onClick={onToggle}
      className={cn(
        'w-full p-6 rounded-[2px] border-2 transition-all duration-200 text-left',
        'hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#C9A84C] focus:ring-offset-2',
        isSelected
          ? 'border-[#C9A84C] bg-[#FBF7EA] shadow-sm'
          : 'border-[#E8E3D6] bg-white shadow-sm hover:border-[#D9D3C3]'
      )}
      aria-pressed={isSelected}
      aria-label={`${isSelected ? 'Deselect' : 'Select'} ${value.title}`}
    >
      <div className='flex items-start gap-4'>
        <div
          className={cn(
            'flex-shrink-0 w-12 h-12 rounded-[2px] flex items-center justify-center transition-colors',
            isSelected ? 'bg-[#C9A84C] text-[#0D0D0E]' : 'bg-[#F4F1E8] text-[#4A4740]'
          )}
        >
          <Icon className='w-6 h-6' />
        </div>
        <div className='flex-1 min-w-0'>
          <h3 className='text-lg font-semibold text-[#1A1915] font-display mb-2'>
            {value.title}
          </h3>
          <p className='text-sm text-[#4A4740] font-body leading-relaxed'>
            {value.description}
          </p>
        </div>
        <div className='flex-shrink-0'>
          <div
            className={cn(
              'w-6 h-6 rounded border-2 flex items-center justify-center transition-colors',
              isSelected
                ? 'border-[#C9A84C] bg-[#C9A84C]'
                : 'border-[#D9D3C3] bg-white'
            )}
          >
            {isSelected && (
              <svg
                className='w-4 h-4 text-[#0D0D0E]'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={3}
                  d='M5 13l4 4L19 7'
                />
              </svg>
            )}
          </div>
        </div>
      </div>
    </button>
  );
}

