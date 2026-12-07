import "./App.css";

function App() {
  return (
    <div className="studio">
      <header className="navigation">
        <span className="logo">FORMA®</span>
        <span className="edition">JOURNAL - VOL. 01</span>
      </header>

      <main>
        <section className="hero">
          <div className="hero-label">
            <span>Independent Creative Studio</span>
            <span>Est. 2026</span>
          </div>

          <h1 className="hero-title">
            <span>Beyond</span>{" "}
            <span>the</span>{" "}
            <span>ordinary.</span>
          </h1>
        </section>

        <section className="editorial-grid">
          <article className="card card-ideas">
            <span>01 - Ideas</span>
            <div className="artwork"></div>
            <h2>Creative disorder.</h2>
          </article>

          <article className="card card-process">
            <span>02 - Process</span>
            <div className="artwork"></div>
            <h2>Beautiful accidents.</h2>
          </article>
        </section>
      </main>
    </div>
  );
}

export default App;