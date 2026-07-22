import { FaWhatsapp, FaInstagram, FaPhone } from 'react-icons/fa';
import styles from './FloatingButtons.module.css';

function FloatingButtons() {
  return (
    <div className={styles.wrapper}>
      <a className={styles.button} href="https://wa.me/919112143889" target="_blank" rel="noreferrer" aria-label="WhatsApp chat">
        <FaWhatsapp />
      </a>
      <a className={styles.button} href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram profile">
        <FaInstagram />
      </a>
      <a className={styles.button} href="tel:+919112143889" aria-label="Call phone">
        <FaPhone />
      </a>
    </div>
  );
}

export default FloatingButtons;
