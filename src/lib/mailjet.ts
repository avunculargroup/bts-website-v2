/**
 * Small Mailjet client shared by the form routes.
 *
 * Reads MAILJET_API_KEY and MAILJET_SECRET_KEY on each call, so a missing key
 * shows up as `null` from `mailjetHeaders()` rather than a crash at import.
 */

const API = 'https://api.mailjet.com';

export const WEBSITE_SENDER = { Email: 'noreply@btreasury.com.au', Name: 'BTS Website' };
export const PUBLIC_SENDER = { Email: 'noreply@btreasury.com.au', Name: 'Bitcoin Treasury Solutions' };
export const ENQUIRY_INBOX = { Email: 'enquiry@btreasury.com.au', Name: 'BTS Team' };
export const BOOKINGS_INBOX = { Email: 'bookings@btreasury.com.au', Name: 'BTS Bookings' };

interface Address {
  Email: string;
  Name?: string;
}

export interface MailjetMessage {
  From: Address;
  To: Address[];
  ReplyTo?: Address;
  Subject: string;
  HTMLPart: string;
  TextPart: string;
  InlinedAttachments?: Array<{ ContentType: string; Filename: string; ContentID: string; Base64Content: string }>;
}

export function mailjetHeaders(): Record<string, string> | null {
  const key = process.env.MAILJET_API_KEY;
  const secret = process.env.MAILJET_SECRET_KEY;
  if (!key || !secret) return null;
  return {
    Authorization: `Basic ${Buffer.from(`${key}:${secret}`).toString('base64')}`,
    'Content-Type': 'application/json',
  };
}

/** Sends one message. Returns false, and logs Mailjet's reply, if it fails. */
export async function sendEmail(headers: Record<string, string>, message: MailjetMessage): Promise<boolean> {
  const res = await fetch(`${API}/v3.1/send`, {
    method: 'POST',
    headers,
    body: JSON.stringify({ Messages: [message] }),
  });
  if (!res.ok) {
    console.error('Mailjet send error:', res.status, await res.json().catch(() => ({})));
  }
  return res.ok;
}

/**
 * Adds an address to a contact list in one call, creating the contact if needed.
 *
 * `addforce` also re-subscribes someone who left the list earlier, which suits a
 * form they have just filled in to join it. `addnoforce` leaves them unsubscribed.
 */
export async function addToList(
  headers: Record<string, string>,
  listId: string,
  contact: { email: string; name?: string },
  action: 'addforce' | 'addnoforce' = 'addforce'
): Promise<boolean> {
  const res = await fetch(`${API}/v3/REST/contactslist/${encodeURIComponent(listId)}/managecontact`, {
    method: 'POST',
    headers,
    body: JSON.stringify({ Email: contact.email, Name: contact.name ?? '', Action: action }),
  });
  if (!res.ok) {
    console.error('Mailjet list error:', res.status, await res.json().catch(() => ({})));
  }
  return res.ok;
}
