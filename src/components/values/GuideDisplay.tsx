'use client';

import { useState } from 'react';
import { type Value } from '@/lib/values-data';
import { Copy, Mail, Check } from 'lucide-react';

interface GuideDisplayProps {
  selectedValues: Value[];
  onEmailClick: () => void;
}

export function GuideDisplay({ selectedValues, onEmailClick }: GuideDisplayProps) {
  const [copied, setCopied] = useState(false);

  const formatGuideForCopy = () => {
    let text = 'Bitcoin Through Values - Your Personalised Guide\n\n';
    text += 'This guide has been customised based on values that matter to you.\n\n';

    selectedValues.forEach((value) => {
      text += `${value.title}\n`;
      value.bulletPoints.forEach((point) => {
        text += `• ${point}\n`;
      });
      text += '\n';
    });

    return text;
  };

  const handleCopy = async () => {
    const text = formatGuideForCopy();
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <div className='bg-white border border-[#E8E3D6] rounded-[2px] p-8 space-y-8'>
      <div className='text-center mb-8'>
        <h2 className='font-display font-medium text-[34px] leading-tight text-[#1A1915] mb-4'>
          Your personalised Bitcoin guide
        </h2>
        <p className='text-[#4A4740] font-body'>
          This guide has been customised based on the values you selected. Share it with your board or colleague to help them understand Bitcoin from their perspective.
        </p>
      </div>

      <div className='space-y-8'>
        {selectedValues.map((value) => {
          const Icon = value.icon;
          return (
            <section key={value.id} className='border-b border-[#F4F1E8] pb-6 last:border-b-0 last:pb-0'>
              <div className='flex items-center gap-3 mb-4'>
                <div className='w-10 h-10 rounded-[2px] bg-[#F4EBD0] flex items-center justify-center'>
                  <Icon className='w-5 h-5 text-[#7A5F20]' />
                </div>
                <h3 className='font-display font-medium text-[26px] text-[#1A1915]'>
                  {value.title}
                </h3>
              </div>
              <ul className='space-y-3 ml-13'>
                {value.bulletPoints.map((point, index) => (
                  <li key={index} className='text-[#4A4740] font-body leading-relaxed flex items-start gap-3'>
                    <span className='text-[#C9A84C] font-bold mt-1 flex-shrink-0'>•</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>

      <div className='flex flex-col sm:flex-row gap-4 pt-6 border-t border-[#E8E3D6]'>
        <button
          onClick={handleCopy}
          className='flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 bg-white border border-[#D9D3C3] text-[#1A1915] font-semibold rounded-[2px] hover:bg-[#FAFAF8] transition-colors duration-150 font-body text-base focus:outline-none focus:ring-2 focus:ring-[#6B6860] focus:ring-offset-2'
        >
          {copied ? (
            <>
              <Check className='w-5 h-5' />
              Copied
            </>
          ) : (
            <>
              <Copy className='w-5 h-5' />
              Copy guide
            </>
          )}
        </button>
        <button
          onClick={onEmailClick}
          className='flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#0D0D0E] text-[#F5D67A] font-semibold rounded-[2px] hover:bg-[#1D1B17] transition-colors duration-150 font-body text-base focus:outline-none focus:ring-2 focus:ring-[#C9A84C] focus:ring-offset-2'
        >
          <Mail className='w-5 h-5' />
          Email guide
        </button>
      </div>
    </div>
  );
}

