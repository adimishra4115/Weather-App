const weatherCodes = {
  0: { label: "Clear sky", emoji: "☀️", theme: "clear" },
  1: { label: "Partly cloudy", emoji: "⛅", theme: "cloudy" },
  2: { label: "Partly cloudy", emoji: "⛅", theme: "cloudy" },
  3: { label: "Overcast", emoji: "☁️", theme: "cloudy" },
  45: { label: "Fog", emoji: "🌫️", theme: "fog" },
  48: { label: "Fog", emoji: "🌫️", theme: "fog" },
  51: { label: "Drizzle", emoji: "🌦️", theme: "rain" },
  53: { label: "Drizzle", emoji: "🌦️", theme: "rain" },
  55: { label: "Drizzle", emoji: "🌦️", theme: "rain" },
  56: { label: "Drizzle", emoji: "🌦️", theme: "rain" },
  57: { label: "Drizzle", emoji: "🌦️", theme: "rain" },
  61: { label: "Rain", emoji: "🌧️", theme: "rain" },
  63: { label: "Rain", emoji: "🌧️", theme: "rain" },
  65: { label: "Rain", emoji: "🌧️", theme: "rain" },
  66: { label: "Rain", emoji: "🌧️", theme: "rain" },
  67: { label: "Rain", emoji: "🌧️", theme: "rain" },
  71: { label: "Snow", emoji: "❄️", theme: "snow" },
  73: { label: "Snow", emoji: "❄️", theme: "snow" },
  75: { label: "Snow", emoji: "❄️", theme: "snow" },
  77: { label: "Snow", emoji: "❄️", theme: "snow" },
  80: { label: "Rain showers", emoji: "🌦️", theme: "rain" },
  81: { label: "Rain showers", emoji: "🌦️", theme: "rain" },
  82: { label: "Rain showers", emoji: "🌦️", theme: "rain" },
  85: { label: "Snow showers", emoji: "🌨️", theme: "snow" },
  86: { label: "Snow showers", emoji: "🌨️", theme: "snow" },
  95: { label: "Thunderstorm", emoji: "⛈️", theme: "storm" },
  96: { label: "Thunderstorm", emoji: "⛈️", theme: "storm" },
  99: { label: "Thunderstorm", emoji: "⛈️", theme: "storm" },
};

export function getWeatherInfo(code, isDay = true) {
  const info = weatherCodes[code] || {
    label: "Unknown conditions",
    emoji: "🌡️",
    theme: "cloudy",
  };
  if (!isDay && [0, 1, 2].includes(code)) {
    return { ...info, emoji: code === 0 ? "🌙" : "☁️🌙" };
  }
  return info;
}
