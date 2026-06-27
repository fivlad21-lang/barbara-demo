import { logo } from '../assets';
import { INSTAGRAM_URL } from '../constants';

export function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-inner">
          <div>
            <a href="#" className="footer-logo" aria-label="Barbara">
              <img src={logo} alt="" className="footer-logo-img" />
            </a>
            <p className="footer-tagline">
              Coffee, brunch, and cocktails in Sarafovo — slow mornings, golden hours.
            </p>
          </div>
          <div className="footer-links">
            <a href="tel:+359877840262">+359 87 784 0262</a>
            <span>ul. Albatros 8, Sarafovo</span>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">Instagram</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2025 Barbara</span>
          <span>Sarafovo · Burgas</span>
        </div>
      </div>
    </footer>
  );
}
