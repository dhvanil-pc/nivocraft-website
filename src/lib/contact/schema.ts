/** Contact form rules, shared by the browser and the server. The server always has the last word. */
export const CONTACT_SERVICES = [
  'ai-automation',
  'website-development',
  'ai-consulting',
  'both',
  'not-sure',
] as const;
export type ContactServiceId = (typeof CONTACT_SERVICES)[number];

export const CONTACT_LIMITS = {
  name: 100,
  business: 120,
  email: 254,
  website: 200,
  message: 3000,
  messageMin: 10,
} as const;

export interface ContactMessage {
  name: string;
  business: string;
  email: string;
  /** Normalized http(s) URL, or an empty string. */
  website: string;
  service: ContactServiceId;
  message: string;
}

export type ContactField = keyof ContactMessage;
export type ContactErrors = Partial<Record<ContactField, string>>;

const EMAIL =
  /^[^\s@<>()[\]\\,;:"]+@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+$/i;

/**
 * Drops control characters so nothing can break out of a header or log line. A receiver that writes
 * to a spreadsheet must still treat values as text, because a message may start with "=".
 */
function clean(value: unknown, multiline = false): string {
  if (typeof value !== 'string') return '';
  const pattern = multiline ? /[\u0000-\u0009\u000b-\u001f\u007f]/g : /[\u0000-\u001f\u007f]+/g;
  return value
    .replace(/\r\n?/g, '\n')
    .replace(pattern, multiline ? '' : ' ')
    .trim();
}

/** Accepts "example.com" as well as a full address. Returns undefined when it is not a web address. */
function normalizeWebsite(value: string): string | undefined {
  if (!value) return '';
  if (/\s/.test(value)) return undefined;
  try {
    const url = new URL(/^[a-z][a-z0-9+.-]*:/i.test(value) ? value : `https://${value}`);
    const valid = /^https?:$/.test(url.protocol) && /\.[a-z]{2,}$/i.test(url.hostname);
    return valid && !url.username && !url.password ? url.toString() : undefined;
  } catch {
    return undefined;
  }
}

export function validateContact(
  input: Record<string, unknown>,
): { ok: true; data: ContactMessage } | { ok: false; errors: ContactErrors } {
  const errors: ContactErrors = {};
  const name = clean(input.name);
  const business = clean(input.business);
  const email = clean(input.email);
  const website = clean(input.website);
  const message = clean(input.message, true);
  const service = CONTACT_SERVICES.find((id) => id === input.service);

  if (!name) errors.name = 'Enter your full name.';
  else if (name.length > CONTACT_LIMITS.name)
    errors.name = `Keep your name under ${CONTACT_LIMITS.name} characters.`;

  if (!business) errors.business = 'Enter your business name.';
  else if (business.length > CONTACT_LIMITS.business)
    errors.business = `Keep the business name under ${CONTACT_LIMITS.business} characters.`;

  if (!email) errors.email = 'Enter your business email.';
  else if (email.length > CONTACT_LIMITS.email || !EMAIL.test(email))
    errors.email = 'Enter an email address like name@company.com.';

  const url = website.length > CONTACT_LIMITS.website ? undefined : normalizeWebsite(website);
  if (url === undefined)
    errors.website = 'Enter a web address like company.com, or leave it blank.';

  if (!service) errors.service = 'Choose the option that fits best.';

  if (message.length < CONTACT_LIMITS.messageMin)
    errors.message = 'Tell us a little more, at least a short sentence.';
  else if (message.length > CONTACT_LIMITS.message)
    errors.message = `Keep your message under ${CONTACT_LIMITS.message} characters.`;

  if (Object.keys(errors).length > 0 || !service || url === undefined) return { ok: false, errors };
  return { ok: true, data: { name, business, email, website: url, service, message } };
}
