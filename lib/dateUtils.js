export function formatLocalDateTime(value) {
  const match = value.match(
    /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/
  );

  if (!match) {
    return value;
  }

  const [, year, month, day, hour, minute] = match;

  const date = new Date(Date.UTC(Number(year), Number(month) - 1, Number(day)));

  const dateText = new Intl.DateTimeFormat("en-NZ", {
    dateStyle: "medium",
    timeZone: "UTC",
  }).format(date);

  const hourNumber = Number(hour);
  const ampm = hourNumber >= 12 ? "pm" : "am";
  const displayHour = hourNumber % 12 || 12;

  return `${dateText}, ${displayHour}:${minute} ${ampm}`;
}

export function formatDuration(departureTime, arrivalTime) {
  const departure = new Date(departureTime);
  const arrival = new Date(arrivalTime);

  const diffMs = arrival - departure;
  const totalMinutes = Math.round(diffMs / 1000 / 60);

  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  if (hours === 0) {
    return `${minutes}m`;
  }

  if (minutes === 0) {
    return `${hours}h`;
  }

  return `${hours}h ${minutes}m`;
}