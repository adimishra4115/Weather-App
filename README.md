# Weather App

A frontend-only React and Vite weather dashboard with city search, current conditions and forecasts.

## Features

- City autocomplete with keyboard navigation
- Current weather, 24-hour forecast and 5-day forecast
- Celsius/Fahrenheit and light/dark settings
- Saved favorite cities and recent searches
- Browser geolocation support
- Shareable city URLs
- Weather-based backgrounds and responsive layout

## Run

```bash
npm install
npm run dev
```

For a production build:

```bash
npm run build
```

## Folder structure

```text
src/
├── main.jsx
├── App.jsx
├── styles/App.css
├── context/SettingsContext.jsx
├── hooks/
│   ├── useLocalStorage.js
│   ├── useDebounce.js
│   └── useWeather.js
├── utils/
│   ├── api.js
│   ├── weatherCodes.js
│   └── format.js
├── components/
└── pages/
```

## React concepts used

- Components and props
- Class component (`ErrorBoundary`)
- `useState`
- `useEffect`
- `useReducer`
- `useContext`
- `useRef`
- `useMemo`
- `useCallback`
- Custom hooks: `useWeather`, `useLocalStorage`, and `useDebounce`
- `React.memo`
- `React.lazy` and `Suspense`
- Error boundaries
- React Router routes, `NavLink`, and `useSearchParams`
- Controlled forms
- Event handling
- Conditional rendering
- List rendering with keys
- `localStorage` persistence

Weather and geocoding data comes from the free Open-Meteo APIs. No API key or backend is used.
