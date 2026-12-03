import { NavLink } from "react-router-dom";
import { useSettings } from "../context/SettingsContext.jsx";

function Navbar() {
  const { unit, theme, toggleUnit, toggleTheme } = useSettings();

  return (
    <nav className="navbar" aria-label="Primary navigation">
      <NavLink className="brand" to="/">Weather</NavLink>
      <div className="nav-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/favorites">Favorites</NavLink>
        <NavLink to="/about">About</NavLink>
      </div>
      <div className="nav-actions">
        <button type="button" onClick={toggleUnit} aria-label={`Switch to ${unit === "C" ? "Fahrenheit" : "Celsius"}`}>
          °{unit}
        </button>
        <button type="button" onClick={toggleTheme} aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}>
          {theme === "light" ? "☀️" : "🌙"}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
