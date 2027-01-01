'use client';

import { useState } from 'react';
import { X } from 'lucide-react';
import { type Value } from '@/lib/values-data';
import { GoldRule } from '@/components/po/GoldRule';
import { SpamTrap } from '@/components/po/SpamTrap';
import { SPAM_TRAP_FIELD, STARTED_AT_FIELD } from '@/lib/enquiry-types';

interface EmailFormProps {
  selectedValues: Value[];
  onSuccess: () => void;
  onCancel: () => void;
}

export function EmailForm({
  selectedValues,
  onSuccess,
  onCancel,
}: EmailFormProps) {
  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    setIsSubmitting(true);
    setMessage('');

    // Validate email
    if (!email || !email.includes('@')) {
      setMessage('Please enter a valid email address');
      setIsSubmitting(false);
      return;
    }

    // Validate first name
    if (!firstName || firstName.trim() === '') {
      setMessage('Please enter your first name');
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch('/api/send-guide', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          firstName: firstName.trim(),
          valueIds: selectedValues.map(v => v.id),
          [SPAM_TRAP_FIELD]: formData.get(SPAM_TRAP_FIELD) ?? '',
          [STARTED_AT_FIELD]: formData.get(STARTED_AT_FIELD) ?? '',
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setIsSuccess(true);
        setMessage('Your guide is on its way.');
        setTimeout(() => {
          onSuccess();
        }, 3500);
      } else {
        setMessage(data.error || 'Failed to send guide. Please try again.');
      }
    } catch {
      setMessage('Network error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center'>
      {/* Backdrop */}
      <div
        className='absolute inset-0 bg-black/50 backdrop-blur-sm'
        onClick={onCancel}
        aria-hidden='true'
      />

      {/* Modal */}
      <div className='relative bg-white rounded-[2px] shadow-xl max-w-md w-full mx-4 p-8'>
        {/* Close Button */}
        <button
          onClick={onCancel}
          className='absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors'
          aria-label='Close modal'
        >
          <X className='w-6 h-6' />
        </button>

        {/* Content */}
        <div>
          {!isSuccess ? (
            <>
              <h2 className='text-2xl font-bold text-[#1A1915] font-display mb-4'>
                Email Your Guide
              </h2>
              <p className='text-[#4A4740] font-body mb-6'>
                Enter your email address to receive your personalised Bitcoin
                Through Values guide.
              </p>
              <form onSubmit={handleSubmit} className='relative space-y-4'>
                <SpamTrap />
                <div>
                  <label
                    htmlFor='firstName'
                    className='block text-sm font-medium text-[#1A1915] mb-2'
                  >
                    First Name <span className='text-red-500'>*</span>
                  </label>
                  <input
                    type='text'
                    id='firstName'
                    value={firstName}
                    onChange={e => setFirstName(e.target.value)}
                    placeholder='Your first name'
                    required
                    className='w-full px-4 py-3 border border-[#E8E3D6] rounded-[2px] focus:outline-none focus:ring-2 focus:ring-[#C9A84C] focus:border-transparent font-body'
                    disabled={isSubmitting}
                  />
                </div>
                <div>
                  <label
                    htmlFor='email'
                    className='block text-sm font-medium text-[#1A1915] mb-2'
                  >
                    Email Address <span className='text-red-500'>*</span>
                  </label>
                  <input
                    type='email'
                    id='email'
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder='your.email@example.com'
                    required
                    className='w-full px-4 py-3 border border-[#E8E3D6] rounded-[2px] focus:outline-none focus:ring-2 focus:ring-[#C9A84C] focus:border-transparent font-body'
                    disabled={isSubmitting}
                  />
                </div>

                <button
                  type='submit'
                  disabled={isSubmitting}
                  className='w-full bg-[#0D0D0E] text-[#F5D67A] py-3 px-6 rounded-[2px] font-semibold hover:bg-[#1D1B17] transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer font-body text-base focus:outline-none focus:ring-2 focus:ring-[#C9A84C] focus:ring-offset-2'
                >
                  {isSubmitting ? 'Sending...' : 'Send Guide'}
                </button>
              </form>
            </>
          ) : (
            <div className='text-center py-2' role='status'>
              {/* Gold diamond mark, echoing the diamond rules in the emails */}
              <div
                className='relative mx-auto mb-7 mt-3 flex h-16 w-16 items-center justify-center'
                aria-hidden='true'
              >
                <span className='absolute inset-[9px] rotate-45 border border-[#C9A84C] bg-[#F4F1E8]' />
                <span className='absolute inset-[15px] rotate-45 border border-[#C9A84C]/40' />
                <svg
                  className='relative h-5 w-5 text-[#7A5F20]'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='square'
                    strokeLinejoin='miter'
                    strokeWidth={1.5}
                    d='M5.5 12.5l4 4 9-9'
                  />
                </svg>
              </div>
              <p className='font-label text-[11px] uppercase tracking-[0.26em] text-[#7A5F20] mb-3'>
                Sent
              </p>
              <h2 className='font-display font-medium text-[28px] leading-tight text-[#1A1915] mb-3'>
                Your guide is on its way
              </h2>
              <p className='text-[15px] text-[#4A4740] font-body mb-0'>
                It should reach {email} in the next few minutes.
              </p>
              <GoldRule width='sm' className='mt-7 justify-center' />
            </div>
          )}

          {message && !isSuccess && (
            <p className='mt-4 text-sm text-[#A33A3A]'>{message}</p>
          )}
        </div>
      </div>
    </div>
  );
}
