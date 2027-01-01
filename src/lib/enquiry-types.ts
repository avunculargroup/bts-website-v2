/** What an enquiry can be about. Shared by the enquiry form and /api/book-session. */
export const enquiryTypes = [
  'In-house training',
  'Executive coaching',
  'Policy facilitation',
  'Training for an accounting firm',
  'Not sure yet',
] as const;

export type EnquiryType = (typeof enquiryTypes)[number];

/** Names of the two hidden spam-check fields that every public form sends. */
export const SPAM_TRAP_FIELD = 'bts_hp';
export const STARTED_AT_FIELD = 'bts_t';
