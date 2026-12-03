import { useSettings } from "../context/SettingsContext.jsx";
import { formatLocalTime } from "../utils/format.js";

function WeatherDetails({ data }) {
  const current = data.current;
  return (
    <section className="card details-card" aria-label="Weather details">
      <h2>Details</h2>
      <div className="details-grid">
        <div className="detail-tile"><span>💧</span><p>Humidity</p><strong>{current.relative_humidity_2m}%</strong></div>
        <div className="detail-tile"><span>💨</span><p>Wind</p><strong>{Math.round(current.wind_speed_10m)} km/h</strong></div>
        <div className="detail-tile"><span>🌧️</span><p>Precipitation</p><strong>{current.precipitation} mm</strong></div>
        <div className="detail-tile"><span>☀️</span><p>UV index</p><strong>{data.daily.uv_index_max[0] ?? "--"}</strong></div>
        <div className="detail-tile"><span>🌅</span><p>Sunrise</p><strong>{formatLocalTime(data.daily.sunrise[0])}</strong></div>
        <div className="detail-tile"><span>🌇</span><p>Sunset</p><strong>{formatLocalTime(data.daily.sunset[0])}</strong></div>
      </div>
    </section>
  );
}

export default WeatherDetails;
