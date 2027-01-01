import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { fetchCall, humanStartedAt, jsonRequest, mockMailjet } from '@/test/helpers';
import { POST as bookSession } from './book-session/route';
import { POST as newsletter } from './newsletter/route';
import { POST as sendGuide } from './send-guide/route';
import { POST as waitlist } from './waitlist/route';
import { values } from '@/lib/values-data';

beforeEach(() => {
  vi.stubEnv('MAILJET_API_KEY', 'key');
  vi.stubEnv('MAILJET_SECRET_KEY', 'secret');
  vi.stubEnv('MAILJET_LIST_ID', '111');
  vi.stubEnv('MAILJET_MINUTE_LIST_ID', '222');
  vi.spyOn(console, 'error').mockImplementation(() => {});
  vi.spyOn(console, 'warn').mockImplementation(() => {});
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('POST /api/book-session', () => {
  const enquiry = {
    name: 'Alex Lee',
    email: 'alex@example.com',
    company: 'Example Pty Ltd',
    sessionType: 'In-house training',
    notes: 'Board session in March',
    bts_t: humanStartedAt(),
  };

  it('emails the bookings inbox with Reply-To set to the visitor', async () => {
    const fetchMock = mockMailjet();
    const res = await bookSession(jsonRequest(enquiry));
    expect(res.status).toBe(200);
    const { url, body } = fetchCall(fetchMock);
    expect(url).toBe('https://api.mailjet.com/v3.1/send');
    expect(body.Messages[0].To[0].Email).toBe('bookings@btreasury.com.au');
    expect(body.Messages[0].ReplyTo).toEqual({ Email: 'alex@example.com', Name: 'Alex Lee' });
  });

  it('escapes visitor text in the email', async () => {
    const fetchMock = mockMailjet();
    await bookSession(jsonRequest({ ...enquiry, notes: '<a href="https://x.test">click</a>' }));
    expect(fetchCall(fetchMock).body.Messages[0].HTMLPart).not.toContain('<a href="https://x.test">');
  });

  it('rejects an enquiry type that is not on the form', async () => {
    const fetchMock = mockMailjet();
    const res = await bookSession(jsonRequest({ ...enquiry, sessionType: 'Anything' }));
    expect(res.status).toBe(400);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('rejects notes over the length cap', async () => {
    mockMailjet();
    const res = await bookSession(jsonRequest({ ...enquiry, notes: 'x'.repeat(5001) }));
    expect(res.status).toBe(400);
  });

  it('rejects a body that is not JSON', async () => {
    mockMailjet();
    const res = await bookSession(jsonRequest('not json'));
    expect(res.status).toBe(400);
  });

  it('answers a bot with success and sends nothing', async () => {
    const fetchMock = mockMailjet();
    const res = await bookSession(jsonRequest({ ...enquiry, bts_hp: 'filled' }));
    expect(res.status).toBe(200);
    expect(fetchMock).not.toHaveBeenCalled();
  });
});

describe('POST /api/newsletter', () => {
  it('adds the address to the list in one call', async () => {
    const fetchMock = mockMailjet();
    const res = await newsletter(jsonRequest({ email: 'cfo@example.com', bts_t: humanStartedAt() }));
    expect(res.status).toBe(200);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const { url, body } = fetchCall(fetchMock);
    expect(url).toBe('https://api.mailjet.com/v3/REST/contactslist/111/managecontact');
    expect(body).toMatchObject({ Email: 'cfo@example.com', Action: 'addforce' });
  });

  it('rejects an invalid address', async () => {
    const fetchMock = mockMailjet();
    const res = await newsletter(jsonRequest({ email: 'nope' }));
    expect(res.status).toBe(400);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('reports a Mailjet failure', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response('{}', { status: 500 })));
    const res = await newsletter(jsonRequest({ email: 'cfo@example.com' }));
    expect(res.status).toBe(500);
  });
});

describe('POST /api/waitlist', () => {
  it('adds to the Minute list without re-subscribing leavers, then tells the team', async () => {
    const fetchMock = mockMailjet();
    const res = await waitlist(jsonRequest({ name: 'Sam', email: 'sam@example.com', bts_t: humanStartedAt() }));
    expect(res.status).toBe(200);
    expect(fetchCall(fetchMock, 0).url).toContain('/contactslist/222/managecontact');
    expect(fetchCall(fetchMock, 0).body.Action).toBe('addnoforce');
    expect(fetchCall(fetchMock, 1).body.Messages[0].ReplyTo.Email).toBe('sam@example.com');
  });

  it('needs a name', async () => {
    mockMailjet();
    const res = await waitlist(jsonRequest({ email: 'sam@example.com' }));
    expect(res.status).toBe(400);
  });
});

describe('POST /api/send-guide', () => {
  const valueIds = [values[0].id];

  it('sends the guide to the visitor', async () => {
    const fetchMock = mockMailjet();
    const res = await sendGuide(jsonRequest({ email: 'dir@example.com', firstName: 'Dana', valueIds }));
    expect(res.status).toBe(200);
    expect(fetchCall(fetchMock).body.Messages[0].To[0]).toEqual({ Email: 'dir@example.com', Name: 'Dana' });
  });

  it('refuses a first name that carries a web address', async () => {
    const fetchMock = mockMailjet();
    const res = await sendGuide(jsonRequest({ email: 'dir@example.com', firstName: 'see bit.ly', valueIds }));
    expect(res.status).toBe(400);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('needs at least one known value', async () => {
    mockMailjet();
    const res = await sendGuide(jsonRequest({ email: 'dir@example.com', firstName: 'Dana', valueIds: ['nope'] }));
    expect(res.status).toBe(400);
  });
});
