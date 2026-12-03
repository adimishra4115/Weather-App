import { Link } from "react-router-dom";

function NotFound() {
  return (
    <main className="page">
      <section className="card not-found">
        <h1>404</h1>
        <p>That page could not be found.</p>
        <Link to="/">Back to Home</Link>
      </section>
    </main>
  );
}

export default NotFound;
