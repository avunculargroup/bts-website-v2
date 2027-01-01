'use client';

import { useEffect, useRef } from 'react';
import { SPAM_TRAP_FIELD, STARTED_AT_FIELD } from '@/lib/enquiry-types';

/**
 * Two hidden fields that help the form routes turn away bots: a field people
 * never see (bots fill it in), and the time the form appeared (bots send
 * instantly). Put one inside each public form.
 */
export function SpamTrap() {
  const startedAt = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (startedAt.current) startedAt.current.value = String(Date.now());
  }, []);

  return (
    <>
      <div aria-hidden='true' className='absolute -left-[10000px] h-px w-px overflow-hidden'>
        <label>
          Leave this empty
          <input type='text' name={SPAM_TRAP_FIELD} tabIndex={-1} autoComplete='off' defaultValue='' />
        </label>
      </div>
      <input ref={startedAt} type='hidden' name={STARTED_AT_FIELD} defaultValue='' />
    </>
  );
}
