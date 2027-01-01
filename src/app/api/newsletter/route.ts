import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { emailField, looksLikeBot, parseForm, spamFields } from '@/lib/form-validation';
import { addToList, mailjetHeaders } from '@/lib/mailjet';

const schema = z.object({ email: emailField, ...spamFields });

/** The Treasury Note sign-up. Adds the address to the Mailjet list in MAILJET_LIST_ID. */
export async function POST(request: NextRequest) {
  try {
    const parsed = await parseForm(request, schema);
    if (!parsed.ok) return parsed.response;
    if (looksLikeBot(parsed.data)) return NextResponse.json({ success: true });

    const headers = mailjetHeaders();
    const listId = process.env.MAILJET_LIST_ID;
    if (!headers || !listId) {
      console.error('Mailjet environment variables not configured');
      return NextResponse.json({ error: 'Newsletter service not configured' }, { status: 500 });
    }

    const added = await addToList(headers, listId, { email: parsed.data.email });
    if (!added) return NextResponse.json({ error: 'Failed to subscribe to newsletter' }, { status: 500 });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Newsletter subscription error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
