import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { detailsTable, eyebrow, emailInlinedAttachments, heading, renderEmail } from '@/lib/email/layout';
import { enquiryTypes } from '@/lib/enquiry-types';
import { emailField, looksLikeBot, optionalText, parseForm, requiredText, spamFields } from '@/lib/form-validation';
import { BOOKINGS_INBOX, WEBSITE_SENDER, mailjetHeaders, sendEmail } from '@/lib/mailjet';

const schema = z.object({
  name: requiredText('name', 120),
  email: emailField,
  phone: optionalText('phone number', 40),
  company: optionalText('organisation', 160),
  role: optionalText('role', 120),
  sessionType: z.enum(enquiryTypes, { error: 'Please choose what you are interested in' }),
  preferredDate: optionalText('preferred date', 60),
  attendees: optionalText('number of attendees', 40),
  notes: optionalText('message', 5000),
  ...spamFields,
});

/** Enquiry form. Emails the bookings inbox, with Reply-To set to the person who wrote. */
export async function POST(request: NextRequest) {
  try {
    const parsed = await parseForm(request, schema);
    if (!parsed.ok) return parsed.response;
    const data = parsed.data;

    // Bots get the same answer as people, so they learn nothing.
    if (looksLikeBot(data)) return NextResponse.json({ success: true });

    const headers = mailjetHeaders();
    if (!headers) {
      console.error('Mailjet env not configured');
      return NextResponse.json({ error: 'Service not configured' }, { status: 500 });
    }

    const rows: Array<[string, string | undefined]> = [
      ['Name', data.name],
      ['Email', data.email],
      ['Phone', data.phone],
      ['Organisation', data.company],
      ['Role', data.role],
      ['Interested in', data.sessionType],
      ['Preferred date', data.preferredDate],
      ['Attendees', data.attendees],
      ['Notes', data.notes],
    ];

    const html = renderEmail({
      preheader: `${data.name} sent an enquiry about ${data.sessionType}.`,
      publicFooter: false,
      content: `
        ${eyebrow('Website enquiry')}
        ${heading(data.sessionType, 28)}
        ${detailsTable(rows)}
      `,
    });

    const text = [
      'New website enquiry',
      '',
      ...rows.filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`),
    ].join('\n');

    const sent = await sendEmail(headers, {
      From: WEBSITE_SENDER,
      To: [BOOKINGS_INBOX],
      ReplyTo: { Email: data.email, Name: data.name },
      Subject: `New website enquiry: ${data.sessionType}`,
      HTMLPart: html,
      TextPart: text,
      InlinedAttachments: emailInlinedAttachments,
    });

    if (!sent) return NextResponse.json({ error: 'Failed to send request' }, { status: 500 });
    return NextResponse.json({ success: true });
  } catch (e) {
    console.error('book-session error', e);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
