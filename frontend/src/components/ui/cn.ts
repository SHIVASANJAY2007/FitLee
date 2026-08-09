/**
 * Tiny className joiner — no dependency (shadcn/ui pattern).
 */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}
