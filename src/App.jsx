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
      </main>
    </div>
  );
}

export default App;