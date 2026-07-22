import { motion } from 'framer-motion';
import { FaBusinessTime, FaBookOpen, FaStickyNote, FaCubes, FaShoppingBag, FaGift, FaPrint, FaDesktop, FaPaintBrush, FaLayerGroup, FaBullhorn } from 'react-icons/fa';
import styles from './Services.module.css';

const serviceCards = [
  { title: 'Visiting Cards', icon: FaBusinessTime },
  { title: 'Brochure Printing', icon: FaBookOpen },
  { title: 'Flyers', icon: FaStickyNote },
  { title: 'Catalogue Printing', icon: FaDesktop },
  { title: 'Sticker Printing', icon: FaStickyNote },
  { title: 'Packaging Boxes', icon: FaCubes },
  { title: 'Paper Bags', icon: FaShoppingBag },
  { title: 'Wedding Cards', icon: FaGift },
  { title: 'Offset Printing', icon: FaPrint },
  { title: 'Digital Printing', icon: FaDesktop },
  { title: 'Flex Printing', icon: FaLayerGroup },
  { title: 'Banner Printing', icon: FaBullhorn }
];

function Services() {
  return (
    <section className={styles.services} id="services">
      <div className={styles.container}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className={styles.label}>OUR SERVICES</span>
          <h2>Print solutions for every requirement, delivered with premium care.</h2>
        </motion.div>
        <div className={styles.grid}>
          {serviceCards.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.article
                className={styles.card}
                key={service.title}
                whileHover={{ y: -12 }}
                whileTap={{ scale: 0.99 }}
                transition={{ duration: 0.3 }}
                data-aos="fade-up"
                data-aos-delay={index * 60}
              >
                <div className={styles.iconWrapper}>
                  <Icon />
                </div>
                <h3>{service.title}</h3>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Services;
