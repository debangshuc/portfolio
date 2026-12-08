const formatter = new Intl.DateTimeFormat('en-GB', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

/**
 * Formats a date as `08 Dec 2026`, in en-GB and UTC so builds are stable
 * regardless of the machine's locale or timezone.
 */
export function formatDate(date: Date): string {
  return formatter.format(date);
}

/**
 * Returns the `YYYY-MM-DD` value for a semantic `<time datetime>` attribute.
 */
export function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}
