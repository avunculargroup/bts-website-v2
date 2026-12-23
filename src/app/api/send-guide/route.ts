import { NextRequest, NextResponse } from 'next/server';
import { values } from '@/lib/values-data';
import { escapeHtml } from '@/lib/escape-html';
import { SITE_URL } from '@/lib/site';
import { button, diamondRule, emailStyles, eyebrow, heading, paragraph, renderEmail, emailInlinedAttachments } from '@/lib/email/layout';

/**
 * Emails a "Bitcoin through values" guide.
 *
 * The guide is built here from the values the person ticked (by id), so the
 * email only ever contains the site's own guide text.
 */
export async function POST(request: NextRequest) {
  try {
    const { email, firstName, valueIds } = await request.json();

    if (!email || typeof email !== 'string' || !email.includes('@')) {
      return NextResponse.json({ error: 'Please enter a valid email address' }, { status: 400 });
    }
    if (!firstName || typeof firstName !== 'string' || firstName.trim() === '') {
      return NextResponse.json({ error: 'Please enter your first name' }, { status: 400 });
    }

    const ids = Array.isArray(valueIds) ? valueIds.map(String) : [];
    const chosen = values.filter((v) => ids.includes(v.id));
    if (chosen.length === 0) {
      return NextResponse.json({ error: 'Please choose at least one value' }, { status: 400 });
    }

    const MAILJET_API_KEY = process.env.MAILJET_API_KEY;
    const MAILJET_SECRET_KEY = process.env.MAILJET_SECRET_KEY;
    if (!MAILJET_API_KEY || !MAILJET_SECRET_KEY) {
      console.error('Mailjet environment variables not configured');
      return NextResponse.json({ error: 'Email service not configured' }, { status: 500 });
    }
    const credentials = Buffer.from(`${MAILJET_API_KEY}:${MAILJET_SECRET_KEY}`).toString('base64');

    const name = firstName.trim().slice(0, 60);
    const { colours: c, serif, sans } = emailStyles;

    const sections = chosen
      .map(
        (value, i) => `
        <tr>
          <td style="padding:24px 0;${i > 0 ? `border-top:1px solid ${c.border};` : ''}">
            <h2 style="margin:0 0 12px;font-family:${serif};font-weight:500;font-size:24px;line-height:1.25;color:${c.ink};">${escapeHtml(
              value.title
            )}</h2>
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
              ${value.bulletPoints
                .map(
                  (point) => `<tr>
                    <td style="width:18px;vertical-align:top;padding:3px 0 10px;color:${c.gold};font-size:8px;line-height:20px;">&#9670;</td>
                    <td style="vertical-align:top;padding:0 0 10px;font-family:${sans};font-size:15px;line-height:1.6;color:${c.inkSecondary};">${escapeHtml(
                      point
                    )}</td>
                  </tr>`
                )
                .join('')}
            </table>
          </td>
        </tr>`
      )
      .join('');

    const content = `
      ${eyebrow('Bitcoin through values')}
      ${heading('Your guide')}
      ${paragraph(`Dear ${escapeHtml(name)},`)}
      ${paragraph(
        'Here are the talking points for the values you chose. Use them to explain Bitcoin to your board or a colleague in terms of what matters to them.'
      )}
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin:8px 0 24px;">
        ${sections}
      </table>
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin:16px 0 20px;">
        <tr><td style="padding:0;">${diamondRule('left')}</td></tr>
      </table>
      ${paragraph(
        'If your board or finance team would like to go further, we run in-house training and executive coaching, tailored to your organisation.'
      )}
      ${button('See how training works', `${SITE_URL}/training`)}
    `;

    const html = renderEmail({ preheader: `Your Bitcoin through values guide, ${name}.`, content });

    const text = [
      'Bitcoin through values: your guide',
      '',
      `Dear ${name},`,
      '',
      'Here are the talking points for the values you chose.',
      '',
      ...chosen.flatMap((v) => [v.title, ...v.bulletPoints.map((p) => `- ${p}`), '']),
      `In-house training and executive coaching: ${SITE_URL}/training`,
      '',
      'Bitcoin Treasury Solutions is a business name of Avuncular Group Pty Ltd, ABN 82 683 088 173.',
      'General information only. Nothing in this email is financial, legal or tax advice.',
    ].join('\n');

    const mailjetResponse = await fetch('https://api.mailjet.com/v3.1/send', {
      method: 'POST',
      headers: { Authorization: `Basic ${credentials}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        Messages: [
          {
            From: { Email: 'noreply@btreasury.com.au', Name: 'Bitcoin Treasury Solutions' },
            To: [{ Email: email, Name: name }],
            Subject: 'Your Bitcoin through values guide',
            HTMLPart: html,
            TextPart: text,
            InlinedAttachments: emailInlinedAttachments,
          },
        ],
      }),
    });

    if (!mailjetResponse.ok) {
      const errorData = await mailjetResponse.json().catch(() => ({}));
      console.error('Mailjet API error:', errorData);
      return NextResponse.json({ error: 'Failed to send guide. Please try again.' }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Send guide error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
