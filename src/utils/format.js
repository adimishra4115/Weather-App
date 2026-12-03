export function formatTemp(celsius, unit) {
  if (celsius == null) return "--";
  const value = unit === "F" ? (celsius * 9) / 5 + 32 : celsius;
  return `${Math.round(value)}°${unit}`;
}

export function formatHour(time) {
  if (!time) return "";
  const hour = Number(time.slice(11, 13));
  if (hour === 0) return "12 AM";
  if (hour === 12) return "12 PM";
  return `${hour > 12 ? hour - 12 : hour} ${hour >= 12 ? "PM" : "AM"}`;
}

export function formatLocalTime(time) {
  if (!time) return "--";
  return formatHour(time);
}

export function formatDay(time, index) {
  if (index === 0) return "Today";
  const date = new Date(`${time}T12:00:00`);
  return date.toLocaleDateString("en-US", { weekday: "short" });
}
