import { Link } from "react-router-dom";

function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-content">
          <p className="small-title">WELCOME TO NOIR</p>

          <h1>
            Taste the
            <br />
            <span>Night.</span>
          </h1>

          <p className="hero-text">
            A sophisticated bar where handcrafted drinks,
            good music and unforgettable nights meet.
          </p>

          <div className="hero-buttons">
            <Link to="/menu" className="main-btn">
              Explore Menu
            </Link>

            <Link to="/reservations" className="outline-btn">
              Book a Table
            </Link>
          </div>
        </div>

        <div className="hero-card">
          <p>TONIGHT</p>
          <h3>LIVE DJ</h3>
          <span>10:00 PM — 2:00 AM</span>
        </div>
      </section>

      <section className="featured">
        <p className="small-title">OUR SIGNATURES</p>
        <h2>Drinks Worth Remembering</h2>

        <div className="drink-grid">
          <div className="drink-card">
            <span>01</span>
            <h3>Midnight Kiss</h3>
            <p>Gin · Blackberry · Lemon · Vanilla</p>
            <strong>$12</strong>
          </div>

          <div className="drink-card">
            <span>02</span>
            <h3>Golden Hour</h3>
            <p>Whiskey · Honey · Orange · Bitters</p>
            <strong>$14</strong>
          </div>

          <div className="drink-card">
            <span>03</span>
            <h3>Noir Martini</h3>
            <p>Vodka · Coffee · Chocolate · Espresso</p>
            <strong>$15</strong>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;