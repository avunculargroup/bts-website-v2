'use client';

import { useId, useState } from 'react';
import { cn } from '@/lib/utils';
import { fieldClasses, type FieldTone } from './fields';
import { SpamTrap } from './SpamTrap';

interface MinuteWaitlistProps {
  tone?: FieldTone;
  className?: string;
}

/** Alpha waitlist for Minute. Posts to /api/waitlist. */
export function MinuteWaitlist({ tone = 'light', className }: MinuteWaitlistProps) {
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
      const res = await fetch('/api/waitlist', {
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
        Thank you. You are on the Minute waitlist, and we will write when a place opens.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={cn('relative grid gap-4 sm:grid-cols-2', className)}>
      <SpamTrap />
      <div>
        <label htmlFor={`${id}-name`} className={c.label}>
          Name
        </label>
        <input id={`${id}-name`} name='name' required autoComplete='name' className={c.input} />
      </div>
      <div>
        <label htmlFor={`${id}-email`} className={c.label}>
          Work email
        </label>
        <input id={`${id}-email`} name='email' type='email' required autoComplete='email' className={c.input} />
      </div>
      <div>
        <label htmlFor={`${id}-org`} className={c.label}>
          Organisation
        </label>
        <input id={`${id}-org`} name='organisation' autoComplete='organization' className={c.input} />
      </div>
      <div>
        <label htmlFor={`${id}-role`} className={c.label}>
          Role
        </label>
        <input id={`${id}-role`} name='role' autoComplete='organization-title' className={c.input} />
      </div>
      <div className='sm:col-span-2 flex flex-col gap-3 sm:flex-row sm:items-center'>
        <button type='submit' className={tone === 'dark' ? 'btn-gold' : 'btn-ink'} disabled={status === 'sending'}>
          {status === 'sending' ? 'Joining…' : 'Join the waitlist'}
        </button>
        {status === 'error' && (
          <p className={cn(c.error, 'mb-0')} role='alert'>
            {error}
          </p>
        )}
      </div>
    </form>
  );
}
