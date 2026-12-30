import { type HeadlineSegment } from '@/types/sections';

/** Heading text with its accent part marked by the caller's class. */
export function Headline({
  segments,
  accentClassName,
}: {
  segments: HeadlineSegment[];
  accentClassName?: string;
}) {
  return segments.map((segment, index) => (
    <span key={index} className={segment.accent ? accentClassName : undefined}>
      {segment.text}
    </span>
  ));
}
