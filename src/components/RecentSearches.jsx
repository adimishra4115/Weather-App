function RecentSearches({ recent, onClear, onSelect }) {
  if (recent.length === 0) return null;
  return (
    <div className="recent-searches">
      <div className="recent-heading">
        <span>Recent searches</span>
        <button type="button" onClick={onClear}>Clear</button>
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
