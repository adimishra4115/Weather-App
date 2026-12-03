import { createContext, useCallback, useContext, useEffect, useMemo } from "react";
import useLocalStorage from "../hooks/useLocalStorage.js";

const SettingsContext = createContext(null);
const FavoritesContext = createContext(null);

export function SettingsProvider({ children }) {
  const systemIsDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const [unit, setUnit] = useLocalStorage("temperature-unit", "C");
  const [theme, setTheme] = useLocalStorage("weather-theme", systemIsDark ? "dark" : "light");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleUnit = useCallback(() => {
    setUnit((current) => (current === "C" ? "F" : "C"));
  }, [setUnit]);

  const toggleTheme = useCallback(() => {
    setTheme((current) => (current === "light" ? "dark" : "light"));
  }, [setTheme]);

  const value = useMemo(() => ({
    unit,
    theme,
    toggleUnit,
    toggleTheme,
  }), [unit, theme, toggleUnit, toggleTheme]);

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useLocalStorage("favorites", []);

  function isFavorite(city) {
    return favorites.some(
      (item) => item.latitude === city.latitude && item.longitude === city.longitude
    );
  }

  function toggleFavorite(city) {
    setFavorites((current) => {
      const exists = current.some(
        (item) => item.latitude === city.latitude && item.longitude === city.longitude
      );
      return exists
        ? current.filter(
            (item) => item.latitude !== city.latitude || item.longitude !== city.longitude
          )
        : [...current, city];
    });
  }

  return (
    <FavoritesContext.Provider value={{ favorites, isFavorite, toggleFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useSettings() {
  return useContext(SettingsContext);
}

export function useFavorites() {
  return useContext(FavoritesContext);
}
