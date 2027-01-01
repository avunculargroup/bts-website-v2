import { describe, expect, it } from 'vitest';
import { emailField, looksLikeBot, personName } from './form-validation';

describe('emailField', () => {
  it('accepts an ordinary address and trims it', () => {
    expect(emailField.parse('  carri@example.com ')).toBe('carri@example.com');
  });

  it('rejects text without a proper domain', () => {
    expect(emailField.safeParse('not-an-email@').success).toBe(false);
    expect(emailField.safeParse('@').success).toBe(false);
  });

  it('rejects a non-string', () => {
    expect(emailField.safeParse(['a@b.com']).success).toBe(false);
  });
});

describe('personName', () => {
  const name = personName('first name', 60);

  it.each(['Chris', 'José', 'Mary-Jane', "Seán O'Neil", 'J.R.'])('accepts %s', (value) => {
    expect(name.safeParse(value).success).toBe(true);
  });

  it.each(['evil.com', 'Visit bit.ly now', 'http://x', 'Anna 2', '', 'a'.repeat(61)])('rejects %s', (value) => {
    expect(name.safeParse(value).success).toBe(false);
  });
});

describe('looksLikeBot', () => {
  it('flags a filled honeypot', () => {
    expect(looksLikeBot({ bts_hp: 'https://spam.example' })).toBe(true);
  });

  it('flags a form sent within two seconds', () => {
    expect(looksLikeBot({ bts_t: String(Date.now() - 500) })).toBe(true);
  });

  it('lets a normal submission through', () => {
    expect(looksLikeBot({ bts_hp: '', bts_t: String(Date.now() - 10_000) })).toBe(false);
  });

  it('lets through a form with no timing field, such as a cached older page', () => {
    expect(looksLikeBot({})).toBe(false);
  });
});
