import { type HeadlineSegment } from '@/types/sections';

/** Heading text. Headings are one colour, so segments are joined as plain text. */
export function Headline({ segments }: { segments: HeadlineSegment[] }) {
  return segments.map((segment) => segment.text).join('');
}
