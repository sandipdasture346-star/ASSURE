import { Link } from 'react-router-dom';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa';
import styles from './Footer.module.css';

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.brand}>
          <div className={styles.logo}>ASSURE</div>
          <p>Premium printing services in Pune for brands, events and packaging with modern quality and fast delivery.</p>
        </div>
        <div className={styles.links}>
          <div>
            <h4>Quick Links</h4>
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/services">Services</Link>
            <Link to="/contact">Contact</Link>
          </div>
          <div>
            <h4>Services</h4>
            <Link to="/services">Brochure Printing</Link>
            <Link to="/services">Packaging Boxes</Link>
            <Link to="/services">Business Cards</Link>
            <Link to="/services">Banner Printing</Link>
          </div>
          <div>
            <h4>Newsletter</h4>
            <p>Subscribe for production updates and print inspiration.</p>
            <form className={styles.newsletter}>
              <input type="email" placeholder="Your email" aria-label="Newsletter email" />
              <button type="submit">Subscribe</button>
            </form>
          </div>
        </div>
      </div>
      <div className={styles.bottom}>
        <p>© 2026 ASSURE PRINT SOLUTION. All rights reserved.</p>
        <div className={styles.social}>
          <a href="https://wa.me/919112143889" target="_blank" rel="noreferrer" aria-label="WhatsApp">
            <FaWhatsapp />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
            <FaInstagram />
          </a>
          <a href="https://www.facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
            <FaFacebookF />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <FaLinkedinIn />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
