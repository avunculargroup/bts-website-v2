/** Shared class names for form fields on dark and light backgrounds. */
export const fieldClasses = {
  dark: {
    label: 'block font-label text-[10.5px] uppercase tracking-[0.22em] text-[#A9A396] mb-2',
    input:
      'w-full rounded-[2px] border border-[#3A372F] bg-[#141413] px-4 py-3 text-[15px] text-[#F4F0E6] placeholder:text-[#77726A] focus:border-[#C9A84C] focus:outline-none focus:ring-1 focus:ring-[#C9A84C]',
    help: 'text-sm text-[#A9A396]',
    error: 'text-sm text-[#E8A0A0]',
    success: 'text-[15px] text-[#F4F0E6]',
  },
  light: {
    label: 'block font-label text-[10.5px] uppercase tracking-[0.22em] text-[#4A4740] mb-2',
    input:
      'w-full rounded-[2px] border border-[#D9D3C3] bg-white px-4 py-3 text-[15px] text-[#1A1915] placeholder:text-[#8F8A80] focus:border-[#C9A84C] focus:outline-none focus:ring-1 focus:ring-[#C9A84C]',
    help: 'text-sm text-[#4A4740]',
    error: 'text-sm text-[#A33A3A]',
    success: 'text-[15px] text-[#1A1915]',
  },
} as const;

export type FieldTone = keyof typeof fieldClasses;
