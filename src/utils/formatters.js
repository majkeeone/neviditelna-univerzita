export function formatDateTime(isoString) {
  if (!isoString) return "-";
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return "-";
  return new Intl.DateTimeFormat(undefined, {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export function displayPublishedValue(value, isPublished) {
  if (!isPublished) return "Hidden";
  if (value === null || value === undefined || value === "") return "-";
  return String(value);
}
