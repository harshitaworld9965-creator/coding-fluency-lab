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

              <div className="artwork">
                <svg viewBox="0 0 160 160" aria-hidden="true">
                  {[0, 15, 30, 45, 60, 75].map((angle) => (
                    <rect
                    key={angle}
                    x="35"
                    y="35"
                    width="90"
                    height="90"
                    fill="none"
                    stroke="currentColor"
                    transform={`rotate(${angle} 80 80)`}
                    />
                  ))}
                </svg>
              </div>

            
            <h2>Creative disorder.</h2>
          </article>

          <article className="card card-process">
            <span>02 - Process</span>

            <div className="artwork">
              <svg viewBox="0 0 160 160" aria-hidden="true">
                {[0, 60, 120, 180, 240, 300].map((angle) => (
                  <circle
                  key={angle}
                  cx="80"
                  cy="52"
                  r="36"
                  fill="none"
                  stroke="#c9f547"
                  transform={`rotate(${angle} 80 80)`}
                  />
                ))}
              </svg>
            </div>

            
            <h2>Beautiful accidents.</h2>
          </article>
        </section>
      </main>

      <footer className="footer">
        <span>FORMA 2026</span>
        <span>A space for curious minds.</span>
      </footer>
    </div>
  );
}

export default App;