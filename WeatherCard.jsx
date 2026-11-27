// Converts Open-Meteo weather codes into readable text
function getCondition(code) {
  if (code === 0) return "Clear Sky ☀️";
  if (code <= 3) return "Partly Cloudy ⛅";
  if (code <= 48) return "Foggy 🌫️";
  if (code <= 67) return "Rainy 🌧️";
  if (code <= 77) return "Snowy ❄️";
  if (code <= 82) return "Rain Showers 🌦️";
  return "Thunderstorm ⛈️";
}

function WeatherCard({ weather }) {
  return (
    <div className="weather-card">
      <h2>
        {weather.name}, {weather.country}
      </h2>
      <p className="temp">{weather.temperature}°C</p>
      <p className="condition">{getCondition(weather.code)}</p>

      <div className="details">
        <div>
          <p className="label">Humidity</p>
          <p>{weather.humidity}%</p>
        </div>
        <div>
          <p className="label">Wind</p>
          <p>{weather.wind} km/h</p>
        </div>
      </div>
    </div>
  );
}

export default WeatherCard;
