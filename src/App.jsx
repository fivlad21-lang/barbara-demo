import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Menu } from './components/Menu';
import { Reservation } from './components/Reservation';
import { Location } from './components/Location';
import { Instagram } from './components/Instagram';
import { Footer } from './components/Footer';
import { useScrollAnimations } from './hooks/useScrollAnimations';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  useScrollAnimations();

  const closeMenu = () => {
    setMenuOpen(false);
    document.body.style.overflow = '';
  };

  const toggleMenu = () => {
    setMenuOpen((open) => {
      const next = !open;
      document.body.style.overflow = next ? 'hidden' : '';
      return next;
    });
  };

  return (
    <>
      <Navbar menuOpen={menuOpen} onToggleMenu={toggleMenu} onCloseMenu={closeMenu} />
      <main>
        <Hero />
        <About />
        <Menu />
        <Reservation />
        <Location />
        <Instagram />
      </main>
      <Footer />
    </>
  );
}
