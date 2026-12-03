import { useMemo } from "react";
import { useSettings } from "../context/SettingsContext.jsx";
import { formatTemp, formatDay } from "../utils/format.js";
import { getWeatherInfo } from "../utils/weatherCodes.js";
import DailyRow from "./DailyRow.jsx";

function DailyForecast({ data }) {
  const { unit } = useSettings();
  const days = useMemo(() => {
    const rows = data.daily.time.slice(1, 6).map((time, offset) => {
      const index = offset + 1;
      return {
        time,
        code: data.daily.weather_code[index],
        max: data.daily.temperature_2m_max[index],
        min: data.daily.temperature_2m_min[index],
        rain: data.daily.precipitation_probability_max[index],
      };
    });
    const lowest = Math.min(...rows.map((day) => day.min));
    const highest = Math.max(...rows.map((day) => day.max));
    const range = highest - lowest || 1;
    // Memoizing bars avoids recalculating offsets when a unit/theme setting rerenders.
    return rows.map((day, index) => {
      const info = getWeatherInfo(day.code, 1);
      return {
        time: day.time,
        day: formatDay(day.time, index + 1),
        emoji: info.emoji,
        label: info.label,
        rain: day.rain,
        left: ((day.min - lowest) / range) * 100,
        width: ((day.max - day.min) / range) * 100,
        temperatures: `${formatTemp(day.min, unit)} / ${formatTemp(day.max, unit)}`,
      };
    });
  }, [data.daily, unit]);

  return (
    <section className="card daily-card">
      <h2>5-day forecast</h2>
      <div className="daily-list">
        {days.map((day) => (
          <DailyRow
            key={day.time}
            day={day.day}
            emoji={day.emoji}
            label={day.label}
            rain={day.rain}
            left={day.left}
            width={day.width}
            temperatures={day.temperatures}
          />
        ))}
      </div>
    </section>
  );
}

export default DailyForecast;
