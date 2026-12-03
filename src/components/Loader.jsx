function Loader() {
  return (
    <div className="loader" aria-label="Loading weather">
      <div className="card skeleton-main"><div className="skeleton title" /><div className="skeleton temperature" /><div className="skeleton line" /></div>
      <div className="card skeleton-details"><div className="skeleton title" /><div className="skeleton-grid">{[1,2,3,4,5,6].map((n) => <div className="skeleton tile" key={n} />)}</div></div>
    </div>
  );
}

export default Loader;
