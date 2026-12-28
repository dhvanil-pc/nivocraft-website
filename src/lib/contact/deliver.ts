import 'server-only';

import { type ContactMessage } from './schema';

const TIMEOUT_MS = 10_000;

/** The webhook that receives messages, such as an n8n workflow that emails the team. */
function webhook(): { url: string; secret?: string } | undefined {
  const url = process.env.CONTACT_WEBHOOK_URL?.trim();
  if (!url) return undefined;
  try {
    const { protocol, hostname } = new URL(url);
    const local = hostname === 'localhost' || hostname === '127.0.0.1';
    if (protocol !== 'https:' && !(local && process.env.NODE_ENV !== 'production'))
      return undefined;
  } catch {
    return undefined;
  }
  return { url, secret: process.env.CONTACT_WEBHOOK_SECRET?.trim() || undefined };
}

export type DeliveryResult = 'sent' | 'not-configured' | 'failed';

/** Sends one message. Reports "sent" only when the receiving service confirms it with a 2xx. */
export async function deliverContact(message: ContactMessage): Promise<DeliveryResult> {
  const target = webhook();
  if (!target) return 'not-configured';

  try {
    const response = await fetch(target.url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(target.secret ? { Authorization: `Bearer ${target.secret}` } : {}),
      },
      body: JSON.stringify({
        ...message,
        source: 'website-contact-form',
        submittedAt: new Date().toISOString(),
      }),
      redirect: 'error',
      cache: 'no-store',
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    return response.ok ? 'sent' : 'failed';
  } catch {
    return 'failed';
  }
}
