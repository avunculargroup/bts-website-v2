'use client';

import { useId, useState } from 'react';
import { cn } from '@/lib/utils';
import { fieldClasses, type FieldTone } from './fields';

export const enquiryTypes = [
  'In-house training',
  'Executive coaching',
  'Policy facilitation',
  'Training for an accounting firm',
  'Not sure yet',
] as const;

export type EnquiryType = (typeof enquiryTypes)[number];

interface EnquiryFormProps {
  tone?: FieldTone;
  defaultType?: EnquiryType;
  submitLabel?: string;
  className?: string;
}

type Status = 'idle' | 'sending' | 'sent' | 'error';

/** Enquiry form. Posts to /api/book-session, which emails the bookings inbox. */
export function EnquiryForm({
  tone = 'dark',
  defaultType = 'In-house training',
  submitLabel = 'Send enquiry',
  className,
}: EnquiryFormProps) {
  const id = useId();
  const c = fieldClasses[tone];
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus('sending');
    setError('');
    try {
      const res = await fetch('/api/book-session', {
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
      <div className={cn('py-6', className)} role='status'>
        <p className={cn(c.success, 'mb-0')}>
          Thank you. Your enquiry has reached Carri and Chris, and one of them will be in touch to arrange a call.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={cn('grid gap-5 sm:grid-cols-2', className)}>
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
        <label htmlFor={`${id}-company`} className={c.label}>
          Organisation
        </label>
        <input id={`${id}-company`} name='company' autoComplete='organization' className={c.input} />
      </div>
      <div>
        <label htmlFor={`${id}-role`} className={c.label}>
          Role
        </label>
        <input id={`${id}-role`} name='role' autoComplete='organization-title' className={c.input} />
      </div>
      <div className='sm:col-span-2'>
        <label htmlFor={`${id}-type`} className={c.label}>
          What are you interested in?
        </label>
        <select id={`${id}-type`} name='sessionType' defaultValue={defaultType} required className={c.input}>
          {enquiryTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>
      <div className='sm:col-span-2'>
        <label htmlFor={`${id}-notes`} className={c.label}>
          What would you like to cover?
        </label>
        <textarea id={`${id}-notes`} name='notes' rows={4} className={c.input} />
      </div>
      <div className='sm:col-span-2 flex flex-col gap-3 sm:flex-row sm:items-center'>
        <button type='submit' className='btn-gold' disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : submitLabel}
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
