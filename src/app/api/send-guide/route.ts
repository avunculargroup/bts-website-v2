import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { values } from '@/lib/values-data';
import { escapeHtml } from '@/lib/escape-html';
import { SITE_URL } from '@/lib/site';
import { button, diamondRule, emailStyles, eyebrow, heading, paragraph, renderEmail, emailInlinedAttachments } from '@/lib/email/layout';
import { emailField, looksLikeBot, parseForm, personName, spamFields } from '@/lib/form-validation';
import { PUBLIC_SENDER, mailjetHeaders, sendEmail } from '@/lib/mailjet';

const schema = z.object({
  email: emailField,
  firstName: personName('first name', 60),
  valueIds: z.array(z.string().max(80)).max(50, { error: 'Please choose fewer values' }),
  ...spamFields,
});

/**
 * Emails a "Bitcoin through values" guide.
 *
 * The guide is built here from the values the person ticked (by id), so the
 * email only ever contains the site's own guide text. The first name is the
 * only visitor text in it, and personName() keeps it to letters.
 */
export async function POST(request: NextRequest) {
  try {
    const parsed = await parseForm(request, schema);
    if (!parsed.ok) return parsed.response;
    const { email, firstName, valueIds } = parsed.data;
    if (looksLikeBot(parsed.data)) return NextResponse.json({ success: true });

    const chosen = values.filter((v) => valueIds.includes(v.id));
    if (chosen.length === 0) {
      return NextResponse.json({ error: 'Please choose at least one value' }, { status: 400 });
    }

    const headers = mailjetHeaders();
    if (!headers) {
      console.error('Mailjet environment variables not configured');
      return NextResponse.json({ error: 'Email service not configured' }, { status: 500 });
    }

    const name = firstName;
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

    const sent = await sendEmail(headers, {
      From: PUBLIC_SENDER,
      To: [{ Email: email, Name: name }],
      Subject: 'Your Bitcoin through values guide',
      HTMLPart: html,
      TextPart: text,
      InlinedAttachments: emailInlinedAttachments,
    });

    if (!sent) return NextResponse.json({ error: 'Failed to send guide. Please try again.' }, { status: 500 });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Send guide error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
