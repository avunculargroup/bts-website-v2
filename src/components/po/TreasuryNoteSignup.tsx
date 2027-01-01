'use client';

import { useId, useState } from 'react';
import { cn } from '@/lib/utils';
import { fieldClasses, type FieldTone } from './fields';
import { SpamTrap } from './SpamTrap';

interface TreasuryNoteSignupProps {
  tone?: FieldTone;
  className?: string;
}

/** Email sign-up for The Treasury Note. Posts to /api/newsletter. */
export function TreasuryNoteSignup({ tone = 'light', className }: TreasuryNoteSignupProps) {
  const id = useId();
  const c = fieldClasses[tone];
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [error, setError] = useState('');

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus('sending');
    setError('');
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || 'Something went wrong. Please try again.');
      setStatus('sent');
      form.reset();
    } catch (e) {
      setStatus('error');
      setError(e instanceof Error ? e.message : 'Something went wrong. Please try again.');
    }
  }

  if (status === 'sent') {
    return (
      <p className={cn(c.success, 'mb-0', className)} role='status'>
        Thank you. The next Treasury Note will come to your inbox.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={cn('relative flex flex-col gap-3 sm:flex-row sm:items-end', className)}>
      <SpamTrap />
      <div className='flex-1'>
        <label htmlFor={`${id}-email`} className={c.label}>
          Work email
        </label>
        <input id={`${id}-email`} name='email' type='email' required autoComplete='email' className={c.input} />
      </div>
      <button type='submit' className={tone === 'dark' ? 'btn-gold' : 'btn-ink'} disabled={status === 'sending'}>
        {status === 'sending' ? 'Subscribing…' : 'Subscribe'}
      </button>
      {status === 'error' && (
        <p className={cn(c.error, 'mb-0 sm:basis-full')} role='alert'>
          {error}
        </p>
      )}
    </form>
  );
}
