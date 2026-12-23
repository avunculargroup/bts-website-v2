import { NextRequest, NextResponse } from 'next/server';
import { detailsTable, eyebrow, emailInlinedAttachments, heading, renderEmail } from '@/lib/email/layout';

export async function POST(request: NextRequest) {
  try {
    const { name, email, phone, company, role, sessionType, preferredDate, attendees, notes } = await request.json();

    if (!name || !email || !sessionType) {
      return NextResponse.json({ error: 'Please fill in all required fields' }, { status: 400 });
    }
    if (!email.includes('@')) {
      return NextResponse.json({ error: 'Please enter a valid email address' }, { status: 400 });
    }

    const MAILJET_API_KEY = process.env.MAILJET_API_KEY;
    const MAILJET_SECRET_KEY = process.env.MAILJET_SECRET_KEY;
    if (!MAILJET_API_KEY || !MAILJET_SECRET_KEY) {
      console.error('Mailjet env not configured');
      return NextResponse.json({ error: 'Service not configured' }, { status: 500 });
    }

    const credentials = Buffer.from(`${MAILJET_API_KEY}:${MAILJET_SECRET_KEY}`).toString('base64');

    const subject = `New website enquiry: ${String(sessionType).slice(0, 60)}`;
    const html = renderEmail({
      preheader: `${name} sent an enquiry about ${sessionType}.`,
      publicFooter: false,
      content: `
        ${eyebrow('Website enquiry')}
        ${heading(String(sessionType), 28)}
        ${detailsTable([
          ['Name', name],
          ['Email', email],
          ['Phone', phone],
          ['Organisation', company],
          ['Role', role],
          ['Interested in', sessionType],
          ['Preferred date', preferredDate],
          ['Attendees', attendees],
          ['Notes', notes],
        ])}
      `,
    });

    const mj = await fetch('https://api.mailjet.com/v3.1/send', {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${credentials}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        Messages: [
          {
            From: { Email: 'noreply@btreasury.com.au', Name: 'BTS Website' },
            To: [ { Email: 'bookings@btreasury.com.au', Name: 'BTS Bookings' } ],
            Subject: subject,
            HTMLPart: html,
            TextPart: `New Session Booking Request\n\nName: ${name}\nEmail: ${email}\n${phone ? `Phone: ${phone}\n` : ''}${company ? `Company: ${company}\n` : ''}${role ? `Role: ${role}\n` : ''}Session Type: ${sessionType}\n${preferredDate ? `Preferred Date: ${preferredDate}\n` : ''}${attendees ? `Estimated Attendees: ${attendees}\n` : ''}${notes ? `\nNotes:\n${notes}` : ''}`,
            InlinedAttachments: emailInlinedAttachments,
          }
        ]
      })
    });

    if (!mj.ok) {
      const errorData = await mj.json();
      console.error('Mailjet error:', errorData);
      return NextResponse.json({ error: 'Failed to send request' }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (e) {
    console.error('book-session error', e);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}


