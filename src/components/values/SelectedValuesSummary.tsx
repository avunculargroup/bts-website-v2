'use client';

import { type Value } from '@/lib/values-data';

interface SelectedValuesSummaryProps {
  selectedValues: Value[];
  onGenerateGuide: () => void;
}

export function SelectedValuesSummary({
  selectedValues,
  onGenerateGuide,
}: SelectedValuesSummaryProps) {
  const count = selectedValues.length;

  return (
    <div className='sticky top-4 z-10 bg-white border-2 border-[#E8E3D6] rounded-[2px] shadow-lg p-6 mb-8'>
      <div className='flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4'>
        <div className='flex-1'>
          <h3 className='text-lg font-semibold text-[#1A1915] font-display mb-2'>
            Selected Values
          </h3>
          {count > 0 ? (
            <div className='space-y-1'>
              <p className='text-sm text-[#4A4740] font-body'>
                {count} {count === 1 ? 'value' : 'values'} selected
              </p>
              <div className='flex flex-wrap gap-2 mt-2'>
                {selectedValues.map((value) => (
                  <span
                    key={value.id}
                    className='inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-[#F4EBD0] text-[#5E4818] border border-[#EBDDB0]'
                  >
                    {value.title}
                  </span>
                ))}
              </div>
            </div>
          ) : (
            <p className='text-sm text-[#5C5850] font-body'>
              Select values that matter to create your personalised guide
            </p>
          )}
        </div>
        <button
          onClick={onGenerateGuide}
          disabled={count === 0}
          className={count === 0
            ? 'px-6 py-3 bg-[#E8E3D6] text-[#6B6860] font-semibold rounded-[2px] cursor-not-allowed font-body text-base'
            : 'px-6 py-3 bg-[#0D0D0E] text-[#F5D67A] font-semibold rounded-[2px] hover:bg-[#1D1B17] transition-colors duration-300 font-body text-base focus:outline-none focus:ring-2 focus:ring-[#C9A84C] focus:ring-offset-2'
          }
          aria-disabled={count === 0}
        >
          Generate Guide
        </button>
      </div>
    </div>
  );
}

