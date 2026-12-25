const formatter = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" });

/** Formats YYYY-MM-DD as "Jan 31, 2026", whatever the reader's time zone. */
export function formatDate(date: string): string {
  return formatter.format(new Date(`${date}T00:00:00Z`));
}
