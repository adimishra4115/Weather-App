import { useEffect, useRef, useState } from "react";
import useDebounce from "../hooks/useDebounce.js";
import { searchCities } from "../utils/api.js";

function SearchBar({ onSelect }) {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [open, setOpen] = useState(false);
  const [highlighted, setHighlighted] = useState(-1);
  const debouncedQuery = useDebounce(query, 400);
  const wrapperRef = useRef(null);
  const inputRef = useRef(null);
  const skipNextSearch = useRef(false);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    let active = true;
    if (skipNextSearch.current) {
      skipNextSearch.current = false;
      setSuggestions([]);
      setOpen(false);
      return () => {
        active = false;
      };
    }

    async function loadSuggestions() {
      if (debouncedQuery.trim().length < 2) {
        setSuggestions([]);
        setOpen(false);
        return;
      }
      try {
        const results = await searchCities(debouncedQuery.trim());
        if (active) {
          setSuggestions(results.slice(0, 5));
          setOpen(true);
          setHighlighted(-1);
        }
      } catch {
        if (active) setSuggestions([]);
      }
    }
    loadSuggestions();
    return () => {
      active = false;
    };
  }, [debouncedQuery]);

  useEffect(() => {
    function handleOutside(event) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) setOpen(false);
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  function selectCity(city) {
    skipNextSearch.current = true;
    setQuery(city.name);
    setSuggestions([]);
    setOpen(false);
    onSelect(city);
  }

  function handleKeyDown(event) {
    if (!open || suggestions.length === 0) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setHighlighted((current) => (current + 1) % suggestions.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setHighlighted((current) => (current <= 0 ? suggestions.length - 1 : current - 1));
    } else if (event.key === "Enter" && highlighted >= 0) {
      event.preventDefault();
      selectCity(suggestions[highlighted]);
    } else if (event.key === "Escape") {
      setOpen(false);
    }
  }

  return (
    <div className="search-wrapper" ref={wrapperRef}>
      <input
        ref={inputRef}
        className="search-input"
        aria-label="Search for a city"
        role="combobox"
        aria-expanded={open}
        aria-controls="city-suggestions"
        value={query}
        placeholder="Search city..."
        onChange={(event) => {
          skipNextSearch.current = false;
          setQuery(event.target.value);
        }}
        onFocus={() => suggestions.length > 0 && setOpen(true)}
        onKeyDown={handleKeyDown}
      />
      {open && (
        <div className="suggestions" id="city-suggestions" role="listbox">
          {suggestions.length === 0 ? (
            <div className="suggestion-empty">No cities found</div>
          ) : (
            suggestions.map((city, index) => (
              <button
                type="button"
                role="option"
                aria-selected={index === highlighted}
                className={index === highlighted ? "suggestion highlighted" : "suggestion"}
                key={`${city.latitude}-${city.longitude}`}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => selectCity(city)}
              >
                <strong>{city.name}</strong>
                <span>{[city.admin1, city.country].filter(Boolean).join(", ")}</span>
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
}

export default SearchBar;
