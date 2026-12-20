import { slugify } from './slugify';

/** Anchor id of a solution tab, e.g. "Lead follow-up" -> "solution-lead-follow-up". */
export function solutionId(title: string): string {
  return `solution-${slugify(title)}`;
}
