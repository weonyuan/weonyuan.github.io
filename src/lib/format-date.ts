/** "2026-01-05" to "Jan 5, 2026". In UTC, or US readers would see the day before. */
export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}
