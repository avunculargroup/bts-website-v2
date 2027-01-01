# Design brief: Bitcoin Treasury Solutions website

**Direction:** Private office (December 2026 rebuild)
**Business:** Bitcoin Treasury Solutions is a business name of Avuncular Group Pty Ltd, ABN 82 683 088 173.

---

## Brand essence

Bitcoin Treasury Solutions (BTS) runs in-house Bitcoin training, executive coaching and policy facilitation for Australian companies, SMEs and accounting firms. The site speaks to CFOs, directors, boards and accounting partners: people who answer for the decision.

The look is a private office: a quiet, well-made room where serious conversations happen. Charcoal and gold, editorial serif headings, generous space and very little decoration. It should feel closer to a private bank or a law firm's letterhead than to a technology product.

The site does not sell to individual investors, and it does not sell Minute. Minute appears only as a small alpha waitlist.

## Personality

**Primary:** trustworthy, discreet
**Secondary:** calm, precise, warm without being casual

**It never feels like:**
- Crypto-native or hype (no neon, no glowing coins, no rocket emojis, no price tickers)
- Generic SaaS (no purple gradients, no stock illustration)
- Stiff or cold (people's names and faces stay on the page)

Dark sections are part of the identity. Charcoal is used for the hero, page mastheads, quote bands, enquiry forms and the footer. Content sections sit on cream or parchment so long reading stays comfortable.

---

## Colour

| Role | Value | Use |
|------|-------|-----|
| Charcoal | `#0D0D0E` | Header, hero, mastheads, footer |
| Charcoal lift | `#1D1B17` | Centre of the radial glow on dark sections |
| Charcoal line | `#2C2A25` | Borders and dividers on dark |
| Cream | `#FAFAF8` | Main content background |
| Parchment | `#F4F1E8` | Alternate bands (Treasury Note, examples, guides) |
| Surface | `#FFFFFF` | Cards on cream |
| Border | `#E8E3D6` | Card and divider lines on light |
| Ink | `#1A1915` | Headings and body on light |
| Ink secondary | `#4A4740` | Supporting text on light |
| Gold | `#C9A84C` | Rules, the gold block, focus rings, underlines |
| Gold gradient | `#B8892A` to `#F5D67A` | Primary buttons, the italic emphasis in the hero |
| Gold ink | `#7A5F20` | Small gold text on light backgrounds (eyebrows, labels) |
| On dark, heading | `#F4F0E6` | Headings on charcoal |
| On dark, body | `#BDB7AA` | Body text on charcoal |
| On dark, muted | `#A9A396` | Labels and secondary text on charcoal |

**Contrast:** small gold text on a light background must use gold ink (`#7A5F20`), which meets 4.5:1. Plain gold (`#C9A84C`) is for lines, shapes and large text only. On charcoal, eyebrows use `#D8B65E`.

The dark background is never flat: use `.bg-charcoal-glow`, a radial lift from `#1D1B17` at the centre to `#0D0D0E`.

## Typography

| Role | Font | Notes |
|------|------|-------|
| Display | Cormorant Garamond 500 | Headings. Italic for a single emphasised word, often in the gold gradient |
| Label | Playfair Display, uppercase | Wordmark, navigation, eyebrows. Tracking 0.22em to 0.3em, 10.5px to 13px |
| Body | DM Sans 400/500 | Body copy, forms, buttons |
| Mono | JetBrains Mono | Figures, if ever needed |

Scale: hero 46px mobile to 72px desktop; page titles 40px to 56px; section headings 34px to 44px; card headings 22px to 30px; body 15px to 17px.

Headings are sentence case. Eyebrows are uppercase by style, written in sentence case in the source.

## Details

- **Corners:** 2px everywhere. No pill buttons, no large radii.
- **Gold rule:** a thin gold line fading out each side with the solid gold block in the middle (`GoldRule`). Used above headings on dark sections, between a quote and its attribution, and in the footer.
- **Gold block:** a small solid gold cube, drawn in CSS 3D without perspective (`GoldBlock`), shared with Minute. It turns slowly on its vertical axis and stands still at the isometric angle under Reduce Motion and in print. On the site it appears in the gold rule, and beside the name on left-aligned quote cards, where a rule would sit too short. Emails keep the flat diamond, because email clients can't draw it.
- **No numerals:** cards and lists carry no Roman or other numbers. The heading leads.
- **Shadows:** none. Separation comes from borders and background changes.
- **Photography:** real photos of Carri and Chris teaching. Cropped tall (4:5) with a small uppercase caption. No stock photos of coins or charts.

## Components

All shared pieces live in `src/components/po/`.

| Component | Purpose |
|-----------|---------|
| `GoldRule` | The gold rule with the gold block |
| `GoldBlock` | The solid gold block on its own |
| `Eyebrow` | Small uppercase label above a heading, light or dark tone |
| `Masthead` | Dark header for inner pages: rule, eyebrow, title, intro |
| `Quote` | Large italic client quote with attribution |
| `EnquiryForm` | The one enquiry form. Posts to `/api/book-session` with an enquiry type |
| `TreasuryNoteSignup` | Email sign-up for The Treasury Note. Posts to `/api/newsletter` |
| `MinuteWaitlist` | Minute alpha waitlist. Posts to `/api/waitlist` |
| `NoteAndMinute` | Parchment band holding both sign-ups |
| `VideoEmbed` | Lazy, privacy-enhanced YouTube embed |

**Buttons** (in `globals.css`):
- `.btn-gold`: gold gradient, charcoal text. The main action on any section.
- `.btn-outline-dark`: outlined, for a second action on charcoal.
- `.btn-ink`: charcoal with gold text, for actions on parchment and cream.
- `.link-underline-gold`: text link with a gold underline.

Hover states use CSS only. Do not set colours with inline `style` or change them with `onMouseOver`.

**Navigation:** Training, Coaching, For accountants, About, then a gold "Book a call" button. Research, The Treasury Note and Minute sit in the footer. The header is charcoal on every page.

**Forms:** labels above fields in small uppercase Playfair; 2px corners; gold focus ring. Success messages replace the form and make no promise about response times.

## Motion

Minimal. Colour transitions of 150ms on links and buttons, a small arrow nudge on list links, and the gold block's slow turn (16 seconds a turn). Nothing animates on scroll. Respect `prefers-reduced-motion`: the block stands still.

## Accessibility

- Text meets WCAG AA contrast (see the colour notes above).
- Every page has one `h1`, set in the masthead or hero.
- Decorative rules and the gold block are `aria-hidden`.
- Images that carry meaning have alt text naming who or what is shown. Stock images are described plainly.

## What good looks like

- A CFO reading the home page knows within a few seconds that this is in-person training for their team, and that nobody is selling them anything.
- Each page has one clear next step, usually an enquiry or a call.
- Nothing on the page would look out of place in a board pack.
