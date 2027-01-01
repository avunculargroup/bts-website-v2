'use client';

import { useId, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { type Value } from '@/lib/values-data';
import { GoldRule } from '@/components/po/GoldRule';
import { SpamTrap } from '@/components/po/SpamTrap';
import { fieldClasses } from '@/components/po/fields';
import { SPAM_TRAP_FIELD, STARTED_AT_FIELD } from '@/lib/enquiry-types';

interface EmailFormProps {
  selectedValues: Value[];
  onSuccess: () => void;
  onCancel: () => void;
}

/**
 * Dialog that emails the visitor their values guide. Built on Radix Dialog, so
 * it traps focus, closes on Escape and returns focus to the button that opened it.
 */
export function EmailForm({ selectedValues, onSuccess, onCancel }: EmailFormProps) {
  const id = useId();
  const c = fieldClasses.light;
  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    setMessage('');

    if (!email || !email.includes('@')) {
      setMessage('Please enter a valid email address');
      return;
    }
    if (!firstName.trim()) {
      setMessage('Please enter your first name');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/send-guide', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          firstName: firstName.trim(),
          valueIds: selectedValues.map(v => v.id),
          [SPAM_TRAP_FIELD]: formData.get(SPAM_TRAP_FIELD) ?? '',
          [STARTED_AT_FIELD]: formData.get(STARTED_AT_FIELD) ?? '',
        }),
      });
      const data = await response.json().catch(() => ({}));

      if (response.ok) {
        setIsSuccess(true);
        setTimeout(() => onSuccess(), 3500);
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
    <Dialog.Root open onOpenChange={open => !open && onCancel()}>
      <Dialog.Portal>
        <Dialog.Overlay className='fixed inset-0 z-50 bg-[#0D0D0E]/60' />
        <Dialog.Content className='fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-[2px] border border-[#E8E3D6] bg-white p-8 focus:outline-none'>
          <Dialog.Close
            className='absolute right-4 top-4 p-1 text-[#4A4740] transition-colors duration-150 hover:text-[#1A1915] focus:outline-none focus:ring-2 focus:ring-[#C9A84C]'
            aria-label='Close'
          >
            <X className='h-5 w-5' strokeWidth={1.5} />
          </Dialog.Close>

          {!isSuccess ? (
            <>
              <Dialog.Title className='font-display font-medium text-[28px] leading-tight text-[#1A1915] mb-3'>
                Email your guide
              </Dialog.Title>
              <Dialog.Description className='text-[15px] text-[#4A4740] mb-6'>
                We will send your Bitcoin through values guide to this address.
              </Dialog.Description>
              <form onSubmit={handleSubmit} className='relative space-y-5' noValidate>
                <SpamTrap />
                <div>
                  <label htmlFor={`${id}-first-name`} className={c.label}>
                    First name
                  </label>
                  <input
                    type='text'
                    id={`${id}-first-name`}
                    value={firstName}
                    onChange={e => setFirstName(e.target.value)}
                    autoComplete='given-name'
                    required
                    maxLength={60}
                    className={c.input}
                    disabled={isSubmitting}
                  />
                </div>
                <div>
                  <label htmlFor={`${id}-email`} className={c.label}>
                    Email
                  </label>
                  <input
                    type='email'
                    id={`${id}-email`}
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    autoComplete='email'
                    required
                    className={c.input}
                    disabled={isSubmitting}
                  />
                </div>
                <button type='submit' disabled={isSubmitting} className='btn-ink w-full'>
                  {isSubmitting ? 'Sending…' : 'Send guide'}
                </button>
                {message && (
                  <p className={`${c.error} mb-0`} role='alert'>
                    {message}
                  </p>
                )}
              </form>
            </>
          ) : (
            <div className='text-center py-2' role='status'>
              {/* Gold diamond mark, echoing the diamond rules in the emails */}
              <div className='relative mx-auto mb-7 mt-3 flex h-16 w-16 items-center justify-center' aria-hidden='true'>
                <span className='absolute inset-[9px] rotate-45 border border-[#C9A84C] bg-[#F4F1E8]' />
                <span className='absolute inset-[15px] rotate-45 border border-[#C9A84C]/40' />
                <svg className='relative h-5 w-5 text-[#7A5F20]' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                  <path strokeLinecap='square' strokeLinejoin='miter' strokeWidth={1.5} d='M5.5 12.5l4 4 9-9' />
                </svg>
              </div>
              <p className='font-label text-[11px] uppercase tracking-[0.26em] text-[#7A5F20] mb-3'>Sent</p>
              <Dialog.Title className='font-display font-medium text-[28px] leading-tight text-[#1A1915] mb-3'>
                Your guide is on its way
              </Dialog.Title>
              <Dialog.Description className='text-[15px] text-[#4A4740] mb-0'>It is on its way to {email}.</Dialog.Description>
              <GoldRule width='sm' className='mt-7 justify-center' />
            </div>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
