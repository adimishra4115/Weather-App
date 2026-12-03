import { useMemo } from "react";
import { useSettings } from "../context/SettingsContext.jsx";
import { formatTemp, formatHour } from "../utils/format.js";
import { getWeatherInfo } from "../utils/weatherCodes.js";
import HourlyCard from "./HourlyCard.jsx";

function HourlyForecast({ data }) {
  const { unit } = useSettings();
  const hours = useMemo(() => {
    // Memoizing these items avoids rebuilding 24 cards unless weather or unit data changes.
    const currentHour = data.current.time.slice(0, 13);
    let start = data.hourly.time.findIndex((time) => time.slice(0, 13) === currentHour);
    if (start < 0) start = 0;
    return data.hourly.time.slice(start, start + 24).map((time, index) => {
      const actualIndex = start + index;
      const info = getWeatherInfo(
        data.hourly.weather_code[actualIndex],
        data.hourly.is_day[actualIndex]
      );
      return {
        time: index === 0 ? "Now" : formatHour(time),
        emoji: info.emoji,
        temperature: formatTemp(data.hourly.temperature_2m[actualIndex], unit),
        rain: data.hourly.precipitation_probability[actualIndex],
      };
    });
  }, [data, unit]);

  return (
    <section className="card hourly-card">
      <h2>Next 24 hours</h2>
      <div className="hourly-row">
        {hours.map((hour, index) => (
          <HourlyCard
            key={`${hour.time}-${index}`}
            time={hour.time}
            emoji={hour.emoji}
            temperature={hour.temperature}
            rain={hour.rain}
          />
        ))}
      </div>
    </section>
  );
}

export default HourlyForecast;
