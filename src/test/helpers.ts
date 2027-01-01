import { vi } from 'vitest';
import type { NextRequest } from 'next/server';

/** A JSON POST request, typed as the NextRequest the route handlers take. */
export function jsonRequest(body: unknown, path = '/api/test'): NextRequest {
  return new Request(`https://example.test${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  }) as unknown as NextRequest;
}

/** Replaces fetch with a mock that answers every Mailjet call with 200. */
export function mockMailjet() {
  const fetchMock = vi.fn(async () => new Response(JSON.stringify({ Data: [] }), { status: 200 }));
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}

/** The URL and parsed JSON body of the nth fetch call. */
export function fetchCall(fetchMock: ReturnType<typeof mockMailjet>, n = 0) {
  const [url, init] = fetchMock.mock.calls[n] as unknown as [string, RequestInit];
  return { url, body: JSON.parse(String(init.body)) };
}

/** A started-at time far enough in the past to pass the speed check. */
export const humanStartedAt = () => String(Date.now() - 10_000);
