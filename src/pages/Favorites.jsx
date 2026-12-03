import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useFavorites, useSettings } from "../context/SettingsContext.jsx";
import useWeather from "../hooks/useWeather.js";
import { formatTemp } from "../utils/format.js";
import { getWeatherInfo } from "../utils/weatherCodes.js";

function FavoriteCard({ city }) {
  const weather = useWeather();
  const { unit } = useSettings();
  const { toggleFavorite } = useFavorites();

  useEffect(() => {
    weather.fetchWeather(city);
  }, [city.latitude, city.longitude, weather.fetchWeather]);

  const info = weather.status === "success"
    ? getWeatherInfo(weather.data.current.weather_code, weather.data.current.is_day)
    : null;

  return (
    <article className="card favorite-card">
      <div className="favorite-card-heading">
        <div>
          <h2>{city.name}</h2>
          <p>{[city.admin1, city.country].filter(Boolean).join(", ")}</p>
        </div>
        <button type="button" aria-label={`Remove ${city.name} from favorites`} onClick={() => toggleFavorite(city)}>★</button>
      </div>
      {weather.status === "loading" && <div className="favorite-loading"><div className="skeleton" /></div>}
      {weather.status === "success" && (
        <Link to={`/?${new URLSearchParams({
          city: city.name,
          lat: String(city.latitude),
          lon: String(city.longitude),
          ...(city.admin1 ? { region: city.admin1 } : {}),
          ...(city.country ? { country: city.country } : {}),
        })}`}>
          <span className="favorite-emoji">{info.emoji}</span>
          <strong>{formatTemp(weather.data.current.temperature_2m, unit)}</strong>
          <span>{info.label}</span>
        </Link>
      )}
      {weather.status === "error" && <p className="favorite-error">Weather unavailable</p>}
    </article>
  );
}

function Favorites() {
  const { favorites } = useFavorites();
  return (
    <main className="page favorites-page">
      <h1>Favorite cities</h1>
      {favorites.length === 0 ? (
        <div className="card empty-state">
          <p>No favorite cities yet. Search for a city and tap the star.</p>
        </div>
      ) : (
        <div className="favorites-grid">
          {favorites.map((city) => <FavoriteCard city={city} key={`${city.latitude}-${city.longitude}`} />)}
        </div>
      )}
    </main>
  );
}

export default Favorites;
