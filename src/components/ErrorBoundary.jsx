import { Component } from "react";

// A class is required because hooks do not provide componentDidCatch.
class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error("Weather app error:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="page">
          <section className="card error-box" role="alert">
            <h1>Something went wrong.</h1>
            <button type="button" onClick={() => window.location.reload()}>
              Reload page
            </button>
          </section>
        </main>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
