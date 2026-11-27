# Weather App (React)

A simple frontend-only weather app built with React + Vite.
Enter a city name to see its current temperature, condition, humidity and wind speed.

Uses the free Open-Meteo API (no API key, no backend).

## How to run

1. Install Node.js (v18 or newer)
2. Open this folder in a terminal and run:

```
npm install
npm run dev
```

3. Open the link shown in the terminal (usually http://localhost:5173)

## Project structure

```
src/
├── main.jsx                 -> entry point, renders App
├── App.jsx                  -> holds state, fetches weather data
├── App.css                  -> styling
└── components/
    ├── SearchBar.jsx        -> input box + search button
    └── WeatherCard.jsx      -> displays the weather result
```

## React concepts used

- Functional components
- Props (passing data from App to child components)
- useState hook (city, weather, loading, error)
- Event handling (onChange, onClick, onKeyDown)
- Conditional rendering (loading / error / result)
- Fetching data from an API with async/await
