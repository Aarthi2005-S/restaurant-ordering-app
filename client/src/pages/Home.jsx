import { Link } from "react-router-dom";

export function Home() {
  return (
    <div className="home">
      <section className="home__hero">
        <div className="home__hero-inner">
          <p className="home__eyebrow">Street Arabiya</p>
          <h1 className="home__title">Authentic Arabic Taste with Indian Twist</h1>
          <p className="home__lead">
            Mandhi, shawarma, and charcoal grills — cooked the traditional way, served with warmth
            you’d expect from your favourite neighbourhood kitchen.
          </p>
          <Link to="/menu" className="home__cta">
            Order Now
          </Link>
        </div>
        <div className="home__pattern" aria-hidden />
      </section>

      <section className="home__stats" aria-label="Highlights">
        <div className="home__stat">
          <span className="home__stat-num">10+</span>
          <span className="home__stat-label">Restaurants</span>
        </div>
        <div className="home__stat">
          <span className="home__stat-num">20+</span>
          <span className="home__stat-label">Food Trucks</span>
        </div>
        <div className="home__stat">
          <span className="home__stat-num">2L+</span>
          <span className="home__stat-label">Happy customers</span>
        </div>
      </section>

      <section className="home__teaser">
        <h2 className="home__h2">Order from your table</h2>
        <p className="home__p">
          Scan the QR on your table, pick your dishes, and we’ll bring them straight to you — no
          waiting at the counter.
        </p>
        <Link to="/menu" className="home__link">
          Browse menu →
        </Link>
      </section>
    </div>
  );
}
