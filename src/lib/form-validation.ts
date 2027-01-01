import { NextResponse } from 'next/server';
import { z } from 'zod';
import { SPAM_TRAP_FIELD, STARTED_AT_FIELD } from '@/lib/enquiry-types';

/** Largest request body a form route accepts, in bytes. */
const MAX_BODY_BYTES = 20_000;

/** A form sent faster than this after the page loaded is treated as a bot. */
const MIN_FILL_MS = 2_000;

const EMAIL_ERROR = 'Please enter a valid email address';

// Built from strings so the ES2017 compile target doesn't reject the Unicode escapes.
const NAME_CHARACTERS = new RegExp("^[\\p{L}\\p{M}' .,-]+$", 'u');
const LOOKS_LIKE_DOMAIN = new RegExp('[\\p{L}\\d-]+\\.\\p{L}{2,}', 'u');

export const emailField = z
  .string({ error: EMAIL_ERROR })
  .trim()
  .max(254, { error: EMAIL_ERROR })
  .pipe(z.email({ error: EMAIL_ERROR }));

/** A required line of text, trimmed, with a length cap. */
export function requiredText(label: string, max: number) {
  return z
    .string({ error: `Please fill in your ${label}` })
    .trim()
    .min(1, { error: `Please fill in your ${label}` })
    .max(max, { error: `Your ${label} is too long` });
}

/** An optional line of text, trimmed, with a length cap. Blank is allowed. */
export function optionalText(label: string, max: number) {
  return z
    .string()
    .trim()
    .max(max, { error: `Your ${label} is too long` })
    .optional();
}

/**
 * A person's name as it will be printed in an email. Letters, spaces and common
 * name punctuation only, and nothing shaped like a web address, so the field
 * can't be used to put a link in front of someone.
 */
export function personName(label: string, max: number) {
  return requiredText(label, max)
    .regex(NAME_CHARACTERS, { error: `Please use letters only in your ${label}` })
    .refine((value) => !LOOKS_LIKE_DOMAIN.test(value), {
      error: `Please use letters only in your ${label}`,
    });
}

/** The two hidden spam-check fields. Both are optional so older pages still work. */
export const spamFields = {
  [SPAM_TRAP_FIELD]: z.string().optional(),
  [STARTED_AT_FIELD]: z.union([z.string(), z.number()]).optional(),
};

type SpamFields = { [SPAM_TRAP_FIELD]?: string; [STARTED_AT_FIELD]?: string | number };

/** True when the hidden field was filled in, or the form was sent implausibly fast. */
export function looksLikeBot(data: SpamFields): boolean {
  if (data[SPAM_TRAP_FIELD]) return true;
  const startedAt = Number(data[STARTED_AT_FIELD]);
  if (Number.isFinite(startedAt) && startedAt > 0 && Date.now() - startedAt < MIN_FILL_MS) return true;
  return false;
}

export type ParsedForm<T> = { ok: true; data: T } | { ok: false; response: NextResponse };

/**
 * Reads a JSON form body and checks it against `schema`. On failure, returns a
 * 400 (or 413 for an oversized body) with the first problem as a plain message.
 */
export async function parseForm<S extends z.ZodType>(request: Request, schema: S): Promise<ParsedForm<z.infer<S>>> {
  const length = Number(request.headers.get('content-length') ?? 0);
  if (length > MAX_BODY_BYTES) {
    return { ok: false, response: NextResponse.json({ error: 'That message is too long' }, { status: 413 }) };
  }

  let raw: string;
  try {
    raw = await request.text();
  } catch {
    return { ok: false, response: NextResponse.json({ error: 'Invalid request' }, { status: 400 }) };
  }
  if (raw.length > MAX_BODY_BYTES) {
    return { ok: false, response: NextResponse.json({ error: 'That message is too long' }, { status: 413 }) };
  }

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return { ok: false, response: NextResponse.json({ error: 'Invalid request' }, { status: 400 }) };
  }

  const result = schema.safeParse(body);
  if (!result.success) {
    const message = result.error.issues[0]?.message ?? 'Please check the form and try again';
    return { ok: false, response: NextResponse.json({ error: message }, { status: 400 }) };
  }
  return { ok: true, data: result.data };
}
