import styles from './WhatsAppChat.module.css';
import { FaWhatsapp } from 'react-icons/fa';

function WhatsAppChat() {
  return (
    <a
      className={styles.chat}
      href="https://wa.me/919112143889"
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
    >
      <FaWhatsapp />
      <span>Chat with us</span>
    </a>
  );
}

export default WhatsAppChat;
