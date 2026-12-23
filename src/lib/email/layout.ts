import { escapeHtml } from '@/lib/escape-html';
import { SITE_URL, legalLine } from '@/lib/site';
import { emailLogoBase64 } from './logo';

/**
 * Private office email layout.
 *
 * Table-based and inline-styled so it renders in Gmail, Outlook and Apple Mail.
 * Web fonts are not reliable in email, so headings fall back to Georgia.
 */

const c = {
  charcoal: '#0D0D0E',
  cream: '#FAFAF8',
  parchment: '#F4F1E8',
  border: '#E8E3D6',
  ink: '#1A1915',
  inkSecondary: '#4A4740',
  gold: '#C9A84C',
  goldInk: '#7A5F20',
  goldLight: '#F5D67A',
  onDark: '#F4F0E6',
  onDarkMuted: '#A9A396',
};

const serif = "'Cormorant Garamond', Georgia, 'Times New Roman', serif";
const label = "'Playfair Display', Georgia, serif";
const sans = "'DM Sans', -apple-system, 'Segoe UI', Helvetica, Arial, sans-serif";

/**
 * The logo travels with the email as an inline attachment (referenced as cid:bts-logo),
 * so it shows without loading anything from the website. Add this to each Mailjet
 * message that uses renderEmail.
 */
export const emailInlinedAttachments = [
  { ContentType: 'image/png', Filename: 'bts-logo.png', ContentID: 'bts-logo', Base64Content: emailLogoBase64 },
];

export const emailStyles = { colours: c, serif, label, sans };

/** Gold rule with a diamond in the middle. Lines and diamond share one row, vertically centred. */
export function diamondRule(align: 'center' | 'left' = 'center') {
  const line = `<td style="width:48px;vertical-align:middle;padding:0;"><div style="height:1px;line-height:1px;font-size:0;background:${c.gold};">&nbsp;</div></td>`;
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0"${
    align === 'center' ? ' align="center"' : ''
  } style="border-collapse:collapse;${align === 'center' ? 'margin:0 auto;' : 'margin:0;'}">
    <tr>
      ${line}
      <td style="vertical-align:middle;padding:0 10px;color:${c.gold};font-size:10px;line-height:10px;mso-line-height-rule:exactly;">&#9670;</td>
      ${line}
    </tr>
  </table>`;
}

export function eyebrow(text: string) {
  return `<p style="margin:0 0 12px;font-family:${label};font-size:11px;letter-spacing:0.26em;text-transform:uppercase;color:${c.goldInk};">${escapeHtml(
    text
  )}</p>`;
}

export function heading(text: string, size = 30) {
  return `<h1 style="margin:0 0 16px;font-family:${serif};font-weight:500;font-size:${size}px;line-height:1.2;color:${c.ink};">${escapeHtml(
    text
  )}</h1>`;
}

export function paragraph(html: string) {
  return `<p style="margin:0 0 16px;font-family:${sans};font-size:15px;line-height:1.65;color:${c.inkSecondary};">${html}</p>`;
}

export function button(text: string, href: string) {
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:8px 0 0;">
    <tr>
      <td style="background:${c.charcoal};border-radius:2px;">
        <a href="${href}" style="display:inline-block;padding:14px 28px;font-family:${sans};font-size:15px;font-weight:600;color:${c.goldLight};text-decoration:none;">${escapeHtml(
          text
        )}</a>
      </td>
    </tr>
  </table>`;
}

/** Rows of label and value, for notification emails to the team. */
export function detailsTable(rows: Array<[string, unknown]>) {
  const body = rows
    .filter(([, value]) => value !== undefined && value !== null && String(value).trim() !== '')
    .map(
      ([name, value]) => `<tr>
        <td style="padding:12px 16px 12px 0;border-bottom:1px solid ${c.border};vertical-align:top;width:140px;font-family:${label};font-size:10.5px;letter-spacing:0.2em;text-transform:uppercase;color:${c.goldInk};">${escapeHtml(
          name
        )}</td>
        <td style="padding:12px 0;border-bottom:1px solid ${c.border};vertical-align:top;font-family:${sans};font-size:15px;line-height:1.55;color:${c.ink};">${escapeHtml(
          value
        ).replace(/\n/g, '<br>')}</td>
      </tr>`
    )
    .join('');
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-top:1px solid ${c.border};margin:8px 0 0;">${body}</table>`;
}

interface LayoutOptions {
  /** Hidden preview text shown in the inbox list. */
  preheader?: string;
  /** Main content, already escaped where needed. */
  content: string;
  /** Show the full footer with the legal line (for emails to the public). */
  publicFooter?: boolean;
}

export function renderEmail({ preheader = '', content, publicFooter = true }: LayoutOptions) {
  const footer = publicFooter
    ? `<p style="margin:0 0 8px;font-family:${sans};font-size:12px;line-height:1.6;color:${c.onDarkMuted};">${escapeHtml(
        legalLine
      )} Suite 513, 585 Little Collins Street, Melbourne VIC 3000.</p>
       <p style="margin:0;font-family:${sans};font-size:12px;line-height:1.6;color:${c.onDarkMuted};">General information only. Nothing in this email is financial, legal or tax advice.</p>`
    : `<p style="margin:0;font-family:${sans};font-size:12px;line-height:1.6;color:${c.onDarkMuted};">Sent from the Bitcoin Treasury Solutions website.</p>`;

  return `<!DOCTYPE html>
<html lang="en-AU">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="color-scheme" content="light only">
    <meta name="format-detection" content="telephone=no, address=no, email=no, date=no">
    <style>
      a[x-apple-data-detectors] { color: inherit !important; text-decoration: none !important; }
      u + #body a { color: inherit; text-decoration: none; }
      @media (max-width: 600px) {
        .po-content { padding: 28px 22px 24px !important; }
        .po-footer { padding: 22px 22px !important; }
      }
    </style>
    <title>Bitcoin Treasury Solutions</title>
  </head>
  <body id="body" style="margin:0;padding:0;background:${c.parchment};">
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;">${escapeHtml(preheader)}</div>
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background:${c.parchment};">
      <tr>
        <td align="center" style="padding:32px 16px;">
          <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="600" style="width:100%;max-width:600px;">
            <tr>
              <td align="center" style="background:${c.charcoal};padding:32px 24px 28px;border-radius:2px 2px 0 0;">
                <a href="${SITE_URL}" style="text-decoration:none;">
                  <img src="cid:bts-logo" width="44" height="44" alt="" style="display:block;margin:0 auto 14px;border:0;outline:none;">
                  <span style="font-family:${label};font-size:12px;letter-spacing:0.28em;text-transform:uppercase;color:${c.onDark};">Bitcoin Treasury Solutions</span>
                </a>
                <div style="height:18px;line-height:18px;font-size:0;">&nbsp;</div>
                ${diamondRule()}
              </td>
            </tr>
            <tr>
              <td class="po-content" style="background:${c.cream};padding:40px 40px 32px;border-left:1px solid ${c.border};border-right:1px solid ${c.border};">
                ${content}
              </td>
            </tr>
            <tr>
              <td class="po-footer" style="background:${c.charcoal};padding:24px 40px;border-radius:0 0 2px 2px;">
                ${footer}
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}
