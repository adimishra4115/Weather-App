import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import SearchBar from "../components/SearchBar.jsx";
import CurrentWeather from "../components/CurrentWeather.jsx";
import WeatherDetails from "../components/WeatherDetails.jsx";
import HourlyForecast from "../components/HourlyForecast.jsx";
import DailyForecast from "../components/DailyForecast.jsx";
import RecentSearches from "../components/RecentSearches.jsx";
import Loader from "../components/Loader.jsx";
import useWeather from "../hooks/useWeather.js";
import useLocalStorage from "../hooks/useLocalStorage.js";
import { getWeatherInfo } from "../utils/weatherCodes.js";

function Home() {
  const [searchParams, setSearchParams] = useSearchParams();
  const weather = useWeather();
  const [recent, setRecent] = useLocalStorage("recent-searches", []);
  const [locationMessage, setLocationMessage] = useState("");
  const [locating, setLocating] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  const rememberCity = useCallback((city) => {
    setRecent((current) => [
      city,
      ...current.filter(
        (item) => item.latitude !== city.latitude || item.longitude !== city.longitude
      ),
    ].slice(0, 5));
  }, [setRecent]);

  const handleSelectCity = useCallback((city) => {
    rememberCity(city);
    setLocationMessage("");
    const params = {
      city: city.name,
      lat: String(city.latitude),
      lon: String(city.longitude),
    };
    if (city.admin1) params.region = city.admin1;
    if (city.country) params.country = city.country;
    setSearchParams(params);
  }, [rememberCity, setSearchParams]);

  useEffect(() => {
    const name = searchParams.get("city");
    const lat = Number(searchParams.get("lat"));
    const lon = Number(searchParams.get("lon"));
    if (name && Number.isFinite(lat) && Number.isFinite(lon)) {
      const city = {
        name,
        admin1: searchParams.get("region") || "",
        country: searchParams.get("country") || "",
        latitude: lat,
        longitude: lon,
      };
      weather.fetchWeather(city);
    }
  }, [searchParams, weather.fetchWeather, retryCount]);

  function handleUseMyLocation() {
    if (!navigator.geolocation) {
      setLocationMessage("Location services are not available in this browser.");
      return;
    }
    setLocating(true);
    setLocationMessage("");
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocating(false);
        handleSelectCity({
          name: "Your location",
          admin1: "",
          country: "",
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
      },
      (error) => {
        setLocating(false);
        if (error.code === 1) setLocationMessage("Location permission was denied. Please allow it and try again.");
        else setLocationMessage("Your location is unavailable. Please search for a city instead.");
      },
      { timeout: 10000 }
    );
  }

  let backgroundClass = "bg-clear";
  if (weather.status === "success") {
    const current = weather.data.current;
    const info = getWeatherInfo(current.weather_code, current.is_day);
    backgroundClass = `bg-${info.theme}`;
    if (current.is_day === 0) backgroundClass += " night";
  }

  return (
    <main className={`home ${backgroundClass}`}>
      <div className="search-section">
        <div className="search-controls">
          <SearchBar onSelect={handleSelectCity} />
          <button type="button" className="location-button" onClick={handleUseMyLocation} disabled={locating} aria-label="Use my location">
            📍 {locating ? "Finding..." : "Use my location"}
          </button>
        </div>
        {locationMessage && <div className="location-message" role="alert">{locationMessage}</div>}
        {weather.status === "idle" && (
          <RecentSearches recent={recent} onClear={() => setRecent([])} onSelect={handleSelectCity} />
        )}
      </div>

      {weather.status === "loading" && <Loader />}
      {weather.status === "error" && (
        <div className="card error-box" role="alert">
          <strong>Weather unavailable</strong>
          <p>{weather.error}</p>
          {weather.city && (
            <button type="button" onClick={() => setRetryCount((count) => count + 1)}>Retry</button>
          )}
        </div>
      )}
      {weather.status === "success" && (
        <div className="weather-layout">
          <div className="weather-left">
            <CurrentWeather city={weather.city} data={weather.data} />
            <WeatherDetails data={weather.data} />
          </div>
          <DailyForecast data={weather.data} />
          <HourlyForecast data={weather.data} />
        </div>
      )}
    </main>
  );
}

export default Home;
