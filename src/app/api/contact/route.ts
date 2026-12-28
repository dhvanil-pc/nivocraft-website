import { deliverContact } from '@/lib/contact/deliver';
import { isRateLimited } from '@/lib/contact/rate-limit';
import { validateContact } from '@/lib/contact/schema';

const MAX_BODY_BYTES = 20_000;
/** People need longer than this to fill in the form; scripts usually don't. */
const MIN_FILL_MS = 2_500;
/** Attempts per visitor and valid messages for the whole site, within the limiter's window. */
const VISITOR_LIMIT = 10;
const SITE_LIMIT = 100;

const reply = (status: number, body: object) =>
  Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

/** Browsers always send Origin with a POST. Anything from another site is refused. */
function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get('origin');
  const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host');
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

/** Reads the body with a hard limit, whatever Content-Length claims. */
async function readBody(request: Request): Promise<string | undefined> {
  const reader = request.body?.getReader();
  if (!reader) return '';
  const chunks: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > MAX_BODY_BYTES) {
      await reader.cancel();
      return undefined;
    }
    chunks.push(value);
  }
  return Buffer.concat(chunks).toString('utf8');
}

/**
 * Contact form endpoint. Validates again on the server, filters simple spam, and passes the message
 * to the configured webhook. It answers `ok` only when the message was accepted for delivery.
 */
export async function POST(request: Request) {
  if (!isSameOrigin(request)) return reply(403, { error: 'forbidden' });
  if (!request.headers.get('content-type')?.startsWith('application/json')) {
    return reply(415, { error: 'unsupported' });
  }

  // The hosting proxy appends the address it saw, so the last entry is the one to trust.
  const visitor = request.headers.get('x-forwarded-for')?.split(',').at(-1)?.trim() || 'unknown';
  if (isRateLimited(`visitor:${visitor}`, VISITOR_LIMIT)) {
    return reply(429, { error: 'rate-limited' });
  }

  const body = await readBody(request);
  if (body === undefined) return reply(413, { error: 'too-large' });

  let input: unknown;
  try {
    input = JSON.parse(body);
  } catch {
    return reply(400, { error: 'invalid' });
  }
  if (typeof input !== 'object' || input === null || Array.isArray(input)) {
    return reply(400, { error: 'invalid' });
  }
  const fields = input as Record<string, unknown>;

  // Spam signals get an honest refusal, so a person caught by mistake knows to email instead.
  const tooFast = typeof fields.elapsed !== 'number' || fields.elapsed < MIN_FILL_MS;
  if (fields.companyFax || tooFast) return reply(400, { error: 'rejected' });

  const result = validateContact(fields);
  if (!result.ok) return reply(422, { error: 'validation', fields: result.errors });

  // Counted here so junk requests cannot use up the allowance for real messages.
  if (isRateLimited('site', SITE_LIMIT)) return reply(429, { error: 'rate-limited' });

  const delivery = await deliverContact(result.data);
  if (delivery === 'sent') return reply(200, { ok: true });

  // Never log what the visitor wrote.
  console.error(`[contact] Message not delivered: ${delivery}`);
  return reply(delivery === 'not-configured' ? 503 : 502, { error: 'unavailable' });
}
