import { useFavorites } from "../context/SettingsContext.jsx";

function FavoriteButton({ city }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const active = isFavorite(city);
  return (
    <button
      type="button"
      className={active ? "favorite-button active" : "favorite-button"}
      aria-label={active ? "Remove from favorites" : "Add to favorites"}
      onClick={() => toggleFavorite(city)}
    >
      {active ? "★" : "☆"}
    </button>
  );
}

export default FavoriteButton;
