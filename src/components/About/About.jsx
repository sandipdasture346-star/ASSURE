import { motion } from 'framer-motion';
import styles from './About.module.css';

const points = [
  { title: 'Mission', description: 'Deliver premium print quality with fast turnaround and outstanding customer service for every brand.' },
  { title: 'Vision', description: 'Be the trusted print partner in Pune, known for modern production, sustainable finishing and bold design impact.' },
  { title: 'Why Choose Us', description: 'Creative print solutions, advanced finishing, strict quality control and personalized support from concept to delivery.' }
];

function About() {
  return (
    <section className={styles.about} id="about">
      <div className={styles.wrapper}>
        <motion.div
          className={styles.intro}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
        >
          <span className={styles.label}>ABOUT ASSURE</span>
          <h2>Crafting premium print stories with precision and production excellence.</h2>
          <p>
            ASSURE PRINT SOLUTION helps businesses bring printed materials to life with polished branding,
            packaging and promotional assets. We combine modern design, offset and digital production,
            and customer-first service for every order.
          </p>
        </motion.div>

        <div className={styles.grid}>
          {points.map((item) => (
            <motion.article
              key={item.title}
              className={styles.card}
              whileHover={{ y: -10 }}
              transition={{ duration: 0.35 }}
            >
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
