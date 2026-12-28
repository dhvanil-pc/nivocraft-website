/**
 * Small in-memory limit for the contact form. It resets on restart and counts per server process,
 * which is enough to stop simple floods without storing visitor data anywhere.
 */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_TRACKED = 5000;

const attempts = new Map<string, { count: number; resetAt: number }>();

export function isRateLimited(key: string, limit: number, now = Date.now()): boolean {
  const entry = attempts.get(key);
  if (!entry || entry.resetAt <= now) {
    if (attempts.size >= MAX_TRACKED) {
      for (const [id, { resetAt }] of attempts) if (resetAt <= now) attempts.delete(id);
      // Still full: drop the oldest entry so memory stays bounded.
      const oldest = attempts.keys().next().value;
      if (attempts.size >= MAX_TRACKED && oldest !== undefined) attempts.delete(oldest);
    }
    attempts.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > limit;
}
