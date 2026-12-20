/** Lowercase, hyphen-separated id for an anchor, e.g. "After-hours inquiries" -> "after-hours-inquiries". */
export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
