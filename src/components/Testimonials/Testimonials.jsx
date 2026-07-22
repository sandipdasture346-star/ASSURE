import { motion } from 'framer-motion';
import { FaStar } from 'react-icons/fa';
import styles from './Testimonials.module.css';

const reviews = [
  { name: 'Sneha Patil', role: 'Marketing Lead', message: 'ASSURE delivered crisp business cards and a standout brochure. Every step was smooth and the finished product felt premium.', rating: 5 },
  { name: 'Amit Sharma', role: 'Brand Manager', message: 'The packaging boxes exceeded our expectations. Quality, speed and friendly support made the entire process easy.', rating: 5 },
  { name: 'Riya Kulkarni', role: 'Event Organizer', message: 'Our event invitations arrived on time and looked amazing. The print finish was flawless and the design guidance was helpful.', rating: 5 }
];

function Testimonials() {
  return (
    <section className={styles.testimonials} id="testimonials">
      <div className={styles.header}>
        <span className={styles.label}>TESTIMONIALS</span>
        <h2>Clients appreciate the premium finishing and attention to every print detail.</h2>
      </div>
      <div className={styles.grid}>
        {reviews.map((item, index) => (
          <motion.article
            key={item.name}
            className={styles.card}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
          >
            <div className={styles.avatar}>
              <span>{item.name.charAt(0)}</span>
            </div>
            <div>
              <div className={styles.meta}>
                <h3>{item.name}</h3>
                <p>{item.role}</p>
              </div>
              <p className={styles.message}>{item.message}</p>
            </div>
            <div className={styles.stars} aria-label={`${item.rating} out of 5 stars`}>
              {Array.from({ length: item.rating }).map((_, idx) => (
                <FaStar key={idx} />
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
