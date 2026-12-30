const nairaWholeFormatter = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

const nairaDecimalFormatter = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/**
 * Formats integer kobo as Nigerian Naira.
 * All monetary values in Amfida are stored in kobo to match the backend API.
 */
export function formatKoboToNaira(amountKobo: number): string {
  const safeKobo = Math.trunc(amountKobo);
  const naira = safeKobo / 100;
  return safeKobo % 100 === 0
    ? nairaWholeFormatter.format(naira)
    : nairaDecimalFormatter.format(naira);
}

/**
 * Formats walking distance from campus in minutes.
 */
export function formatDistance(minutes: number): string {
  if (minutes < 60) {
    return `${minutes} min walk`;
  }
  const hours = Math.floor(minutes / 60);
  const remainder = minutes % 60;
  if (remainder === 0) {
    return `${hours} hr walk`;
  }
  return `${hours} hr ${remainder} min walk`;
}

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

/**
 * Formats an ISO date string (YYYY-MM-DD or full timestamp) deterministically in UTC.
 */
export function formatDate(value: string): string {
  const normalized = value.length === 10 ? `${value}T00:00:00Z` : value;
  const parsed = new Date(normalized);
  if (Number.isNaN(parsed.getTime())) {
    return value;
  }
  return dateFormatter.format(parsed);
}

/**
 * Joins conditional class names without external dependencies.
 */
export function cn(
  ...values: Array<string | false | null | undefined>
): string {
  return values.filter(Boolean).join(" ");
}
