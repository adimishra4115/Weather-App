function About() {
  return (
    <main className="page about-page">
      <section className="card">
        <h1>About this weather app</h1>
        <p>A frontend-only React weather dashboard for finding current conditions and forecasts.</p>
        <h2>Built with</h2>
        <ul>
          <li>React 18 and Vite</li>
          <li>React Router v6</li>
          <li>Plain JavaScript and CSS</li>
          <li>Open-Meteo geocoding and forecast APIs</li>
        </ul>
        <p>Weather data is provided by Open-Meteo. No API key or backend is used.</p>
      </section>
    </main>
  );
}

export default About;
