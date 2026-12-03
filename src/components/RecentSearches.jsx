import useLocalStorage from "../hooks/useLocalStorage.js";

function RecentSearches({ onSelect }) {
  const [recent, setRecent] = useLocalStorage("recent-searches", []);

  if (recent.length === 0) return null;
  return (
    <div className="recent-searches">
      <div className="recent-heading">
        <span>Recent searches</span>
        <button type="button" onClick={() => setRecent([])}>Clear</button>
      </div>
      <div className="recent-chips">
        {recent.map((city) => (
          <button type="button" key={`${city.latitude}-${city.longitude}`} onClick={() => onSelect(city)}>
            {city.name}
          </button>
        ))}
      </div>
    </div>
  );
}

export default RecentSearches;
