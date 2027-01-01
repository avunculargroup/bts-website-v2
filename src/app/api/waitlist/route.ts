import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { detailsTable, eyebrow, heading, renderEmail, emailInlinedAttachments } from '@/lib/email/layout';
import { emailField, looksLikeBot, optionalText, parseForm, requiredText, spamFields } from '@/lib/form-validation';
import { ENQUIRY_INBOX, WEBSITE_SENDER, addToList, mailjetHeaders, sendEmail } from '@/lib/mailjet';

const schema = z.object({
  name: requiredText('name', 120),
  email: emailField,
  organisation: optionalText('organisation', 160),
  role: optionalText('role', 120),
  ...spamFields,
});

/**
 * Minute alpha waitlist.
 *
 * Adds the person to the Mailjet list in MAILJET_MINUTE_LIST_ID (when set) and
 * emails the team so someone can follow up.
 */
export async function POST(request: NextRequest) {
  try {
    const parsed = await parseForm(request, schema);
    if (!parsed.ok) return parsed.response;
    const { name, email, organisation, role } = parsed.data;
    if (looksLikeBot(parsed.data)) return NextResponse.json({ success: true });

    const headers = mailjetHeaders();
    if (!headers) {
      console.error('Mailjet environment variables not configured');
      return NextResponse.json({ error: 'Waitlist service not configured' }, { status: 500 });
    }

    const listId = process.env.MAILJET_MINUTE_LIST_ID;
    if (listId) {
      const added = await addToList(headers, listId, { email, name }, 'addnoforce');
      if (!added) {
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
      timeZone: 'Australia/Melbourne',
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

    const sent = await sendEmail(headers, {
      From: WEBSITE_SENDER,
      To: [ENQUIRY_INBOX],
      ReplyTo: { Email: email, Name: name },
      Subject: 'New Minute alpha waitlist sign-up',
      HTMLPart: html,
      TextPart: text,
      InlinedAttachments: emailInlinedAttachments,
    });

    // The person is already on the list if the list is configured, so only fail when it is not.
    if (!sent && !listId) {
      return NextResponse.json({ error: 'Failed to join the waitlist. Please try again.' }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Waitlist signup error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
