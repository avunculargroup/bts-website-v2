import { NextRequest, NextResponse } from 'next/server';
import { detailsTable, eyebrow, heading, renderEmail, emailInlinedAttachments } from '@/lib/email/layout';

/**
 * Minute alpha waitlist.
 *
 * Adds the person to the Mailjet list in MAILJET_MINUTE_LIST_ID (when set) and
 * emails the team so someone can follow up.
 */
export async function POST(request: NextRequest) {
  try {
    const { name, email, organisation, role } = await request.json();

    if (!name || !email) {
      return NextResponse.json({ error: 'Please fill in your name and work email' }, { status: 400 });
    }
    if (typeof email !== 'string' || !email.includes('@')) {
      return NextResponse.json({ error: 'Please enter a valid email address' }, { status: 400 });
    }

    const MAILJET_API_KEY = process.env.MAILJET_API_KEY;
    const MAILJET_SECRET_KEY = process.env.MAILJET_SECRET_KEY;
    const MAILJET_MINUTE_LIST_ID = process.env.MAILJET_MINUTE_LIST_ID;

    if (!MAILJET_API_KEY || !MAILJET_SECRET_KEY) {
      console.error('Mailjet environment variables not configured');
      return NextResponse.json({ error: 'Waitlist service not configured' }, { status: 500 });
    }

    const credentials = Buffer.from(`${MAILJET_API_KEY}:${MAILJET_SECRET_KEY}`).toString('base64');
    const headers = { Authorization: `Basic ${credentials}`, 'Content-Type': 'application/json' };

    if (MAILJET_MINUTE_LIST_ID) {
      const listResponse = await fetch(
        `https://api.mailjet.com/v3/REST/contactslist/${encodeURIComponent(MAILJET_MINUTE_LIST_ID)}/managecontact`,
        {
          method: 'POST',
          headers,
          body: JSON.stringify({ Email: email, Name: String(name), Action: 'addnoforce' }),
        }
      );
      if (!listResponse.ok) {
        const errorData = await listResponse.json().catch(() => ({}));
        console.error('Mailjet Minute list error:', errorData);
        return NextResponse.json({ error: 'Failed to join the waitlist. Please try again.' }, { status: 500 });
      }
    } else {
      console.warn('MAILJET_MINUTE_LIST_ID is not set; waitlist sign-up emailed to the team only');
    }

    const date = new Date().toLocaleDateString('en-AU', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

    const html = renderEmail({
      preheader: `${name} joined the Minute alpha waitlist.`,
      publicFooter: false,
      content: `
        ${eyebrow('Minute alpha')}
        ${heading('New waitlist sign-up', 28)}
        ${detailsTable([
          ['Name', name],
          ['Email', email],
          ['Organisation', organisation],
          ['Role', role],
          ['Date', date],
        ])}
      `,
    });
    const text = [
      'New Minute alpha waitlist sign-up',
      '',
      `Name: ${name}`,
      `Email: ${email}`,
      organisation ? `Organisation: ${organisation}` : '',
      role ? `Role: ${role}` : '',
      '',
      `Date: ${date}`,
    ]
      .filter((line, i, all) => line !== '' || all[i - 1] !== '')
      .join('\n');

    const mailjetResponse = await fetch('https://api.mailjet.com/v3.1/send', {
      method: 'POST',
      headers,
      body: JSON.stringify({
        Messages: [
          {
            From: { Email: 'noreply@btreasury.com.au', Name: 'BTS Website' },
            To: [{ Email: 'enquiry@btreasury.com.au', Name: 'BTS Team' }],
            Subject: 'New Minute alpha waitlist sign-up',
            HTMLPart: html,
            TextPart: text,
            InlinedAttachments: emailInlinedAttachments,
          },
        ],
      }),
    });

    if (!mailjetResponse.ok) {
      const errorData = await mailjetResponse.json().catch(() => ({}));
      console.error('Mailjet send error:', errorData);
      // The person is already on the list if the list is configured, so only fail when it is not.
      if (!MAILJET_MINUTE_LIST_ID) {
        return NextResponse.json({ error: 'Failed to join the waitlist. Please try again.' }, { status: 500 });
      }
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Waitlist signup error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
