# Weather App (React)

A simple frontend-only weather app built with React + Vite.
Enter a city name to see its current temperature, condition, humidity and wind speed.

Uses the free Open-Meteo API (no API key, no backend).

## Run the website quickly

In VS Code, press **Ctrl+Shift+B** (or **Cmd+Shift+B** on macOS).
This runs the project and opens the website automatically.

If that shortcut does not open the app, open the Command Palette
(`Ctrl+Shift+P`) and select **Tasks: Run Task**, then choose
**Start Weather App**.

You can also run it from a terminal:

```
npm install
npm start
```

Open http://localhost:5173 if it does not open automatically.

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
