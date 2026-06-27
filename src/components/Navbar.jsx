import { useEffect, useState } from 'react';
import { logo } from '../assets';

export function Navbar({ menuOpen, onToggleMenu, onCloseMenu }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <nav id="navbar" className={scrolled ? 'scrolled' : ''}>
        <div className="container">
          <a href="#" className="nav-logo" aria-label="Barbara home" onClick={onCloseMenu}>
            <img src={logo} alt="" className="nav-logo-img" />
          </a>
          <ul className="nav-links">
            <li><a href="#about">About</a></li>
            <li><a href="#menu">Menu</a></li>
            <li><a href="#location">Location</a></li>
            <li><a href="#reservation" className="nav-reserve">Reserve</a></li>
          </ul>
          <button
            className={`burger${menuOpen ? ' open' : ''}`}
            type="button"
            aria-label="Open menu"
            onClick={onToggleMenu}
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>

      <div id="mobile-menu" className={menuOpen ? 'open' : ''} aria-hidden={!menuOpen}>
        <a href="#about" className="mob-link" onClick={onCloseMenu}>About</a>
        <a href="#menu" className="mob-link" onClick={onCloseMenu}>Menu</a>
        <a href="#location" className="mob-link" onClick={onCloseMenu}>Location</a>
        <a href="#reservation" className="mob-link mob-reserve" onClick={onCloseMenu}>Reserve a Table</a>
      </div>
    </>
  );
}
