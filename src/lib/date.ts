/**
 * Format a date as `YYYY-MM-DD` in the user's time zone.
 *
 * Do not use `date.toISOString().split("T")[0]` for this: it converts to UTC
 * first, so users ahead of UTC (e.g. Jakarta, UTC+7) get yesterday's date.
 */
export function toDateString(date: Date): string {
  const year = String(date.getFullYear()).padStart(4, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/** Return a new date moved by the given number of calendar days. */
export function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

/** Parse a `YYYY-MM-DD` string as midnight in the user's time zone. */
export function parseDateString(value: string): Date {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
}
