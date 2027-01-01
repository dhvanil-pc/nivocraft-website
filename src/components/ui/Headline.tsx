import { type HeadlineSegment } from '@/types/sections';

/**
 * Heading text. Headings are one colour in the V3 system, so segments are joined as plain text.
 * `accentClassName` is accepted for older callers and ignored.
 */
export function Headline({ segments }: { segments: HeadlineSegment[]; accentClassName?: string }) {
  return segments.map((segment) => segment.text).join('');
}
