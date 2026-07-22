import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FiMenu, FiX, FiPhone, FiMail, FiMapPin } from 'react-icons/fi';
import styles from './Navbar.module.css';

const navigation = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Reviews', to: '/reviews' },
  { label: 'Contact', to: '/contact' }
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`${styles.navbar} ${scrolled ? styles.sticky : ''}`}>
      <div className={styles.bar}>
        <Link className={styles.logo} to="/">
          <span className={styles.mark}>ASSURE</span>
          <span className={styles.small}>PRINT SOLUTION</span>
        </Link>

        <nav className={`${styles.navigation} ${mobileOpen ? styles.open : ''}`}> 
          {navigation.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className={styles.actions}>
          <a className={styles.phone} href="tel:+919112143889" aria-label="Call ASSURE PRINT SOLUTION">
            <FiPhone /> +91 9112143889
          </a>
          <Link className={styles.quote} to="/quote">
            Request Quote
          </Link>
          <button className={styles.burger} onClick={() => setMobileOpen((state) => !state)} aria-label="Toggle menu">
            {mobileOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>
      <div className={styles.contactStrip}>
        <div>
          <FiMapPin /> Shaniwar Peth, Pune
        </div>
        <div>
          <FiMail /> contact@assureprintsolution.com
        </div>
      </div>
    </header>
  );
}

export default Navbar;
