import { motion } from 'framer-motion';
import { FaArrowRight, FaWhatsapp } from 'react-icons/fa';
import styles from './Hero.module.css';

function Hero() {
  return (
    <section className={styles.hero} id="home">
      <div className={styles.container}>
        <motion.div
          className={styles.content}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        >
          <span className={styles.label}>Premium Printing Services</span>
          <h1 className={styles.title}>
            ASSURE PRINT SOLUTION delivers bold, premium printing for brands and events.
          </h1>
          <p className={styles.subtitle}>
            Modern design, fast production, custom packaging and flawless finishing for business cards, brochures, banners, cartons and more.
          </p>
          <div className={styles.actions}>
            <a className={styles.primaryButton} href="/quote">
              Get Quote <FaArrowRight />
            </a>
            <a className={styles.secondaryButton} href="https://wa.me/919112143889" target="_blank" rel="noreferrer">
              <FaWhatsapp /> WhatsApp
            </a>
          </div>
          <div className={styles.stats}>
            <div>
              <strong>12+</strong>
              <span>Years Experience</span>
            </div>
            <div>
              <strong>550+</strong>
              <span>Projects Delivered</span>
            </div>
            <div>
              <strong>280+</strong>
              <span>Happy Clients</span>
            </div>
          </div>
        </motion.div>
        <motion.div
          className={styles.visual}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease: 'easeOut' }}
        >
          <div className={styles.card}>
            <div className={styles.glow} />
          </div>
          <div className={styles.caption}>Access premium print quality from our Pune production studio.</div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
