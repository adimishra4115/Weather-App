import { useSettings, useFavorites } from "../context/SettingsContext.jsx";
import { formatTemp, formatLocalTime } from "../utils/format.js";
import { getWeatherInfo } from "../utils/weatherCodes.js";
import FavoriteButton from "./FavoriteButton.jsx";

function CurrentWeather({ city, data }) {
  const { unit } = useSettings();
  const { isFavorite } = useFavorites();
  const current = data.current;
  const info = getWeatherInfo(current.weather_code, current.is_day);

  return (
    <section className="card current-weather">
      <div className="current-heading">
        <div>
          <p className="location-name">{city.name}</p>
          <p className="location-region">{[city.admin1, city.country].filter(Boolean).join(", ")}</p>
        </div>
        <FavoriteButton city={city} />
      </div>
      <div className="current-main">
        <span className="weather-emoji" aria-hidden="true">{info.emoji}</span>
        <div>
          <p className="temperature">{formatTemp(current.temperature_2m, unit)}</p>
          <p className="condition">{info.label}</p>
        </div>
      </div>
      <div className="temperature-summary">
        <span>Feels like {formatTemp(current.apparent_temperature, unit)}</span>
        <span>High {formatTemp(data.daily.temperature_2m_max[0], unit)}</span>
        <span>Low {formatTemp(data.daily.temperature_2m_min[0], unit)}</span>
      </div>
      <p className="updated">Last update: {formatLocalTime(current.time)}</p>
    </section>
  );
}

export default CurrentWeather;
