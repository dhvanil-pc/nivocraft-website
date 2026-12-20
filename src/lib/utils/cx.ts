/** Joins class names, skipping falsy values. Use with CSS Module classes. */
export function cx(...classNames: (string | false | null | undefined)[]): string {
  return classNames.filter(Boolean).join(' ');
}
