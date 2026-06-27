import { logo } from '../assets';

export function Hero() {
  return (
    <section id="hero">
      <div className="hero-bg hero-bg--gradient">
        <div className="hero-overlay" />
      </div>
      <div className="hero-content container">
        <div className="hero-logo" aria-hidden="true">
          <img src={logo} alt="" className="hero-logo-img" />
        </div>
        <p className="hero-tagline">Coffee · Brunch · Cocktails</p>
        <p className="hero-location">Sarafovo, Burgas</p>
        <div className="hero-ctas">
          <a href="#reservation" className="btn btn-primary">Reserve a Table</a>
          <a href="#menu" className="btn btn-outline">View Menu</a>
        </div>
      </div>
    </section>
  );
}
