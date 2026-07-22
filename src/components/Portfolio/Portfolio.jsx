import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { FaImages, FaBoxes, FaTag, FaHeart, FaBook } from 'react-icons/fa';
import styles from './Portfolio.module.css';

const filterOptions = ['All', 'Business Cards', 'Boxes', 'Labels', 'Wedding Cards', 'Brochures'];
const portfolioItems = [
  { title: 'Corporate Business Card', category: 'Business Cards', image: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=900&q=80' },
  { title: 'Luxury Box Packaging', category: 'Boxes', image: 'https://images.unsplash.com/photo-1547453828-f3171724b80d?auto=format&fit=crop&w=900&q=80' },
  { title: 'Label Design', category: 'Labels', image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80' },
  { title: 'Wedding Invitation', category: 'Wedding Cards', image: 'https://images.unsplash.com/photo-1495467033336-55b6733c7aaf?auto=format&fit=crop&w=900&q=80' },
  { title: 'Brand Brochure', category: 'Brochures', image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80' },
  { title: 'Elegant Box Art', category: 'Boxes', image: 'https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=900&q=80' }
];

function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedItem, setSelectedItem] = useState(null);

  const filteredItems = useMemo(() => {
    return activeFilter === 'All'
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  return (
    <section className={styles.portfolio} id="portfolio">
      <div className={styles.header}>
        <span className={styles.label}>PORTFOLIO</span>
        <h2>Work that reflects polished print quality and impactful brand presence.</h2>
      </div>

      <div className={styles.filters}>
        {filterOptions.map((option) => (
          <button
            key={option}
            className={`${styles.filterButton} ${activeFilter === option ? styles.active : ''}`}
            onClick={() => setActiveFilter(option)}
          >
            {option}
          </button>
        ))}
      </div>

      <div className={styles.grid}>
        {filteredItems.map((item) => (
          <motion.article
            key={item.title}
            className={styles.item}
            whileHover={{ scale: 1.02 }}
            onClick={() => setSelectedItem(item)}
          >
            <img src={item.image} alt={item.title} loading="lazy" />
            <div className={styles.overlay}>
              <FaImages />
              <h3>{item.title}</h3>
              <span>{item.category}</span>
            </div>
          </motion.article>
        ))}
      </div>

      {selectedItem && (
        <div className={styles.lightbox} onClick={() => setSelectedItem(null)} role="button" tabIndex={0}>
          <div className={styles.lightboxContent} onClick={(event) => event.stopPropagation()}>
            <img src={selectedItem.image} alt={selectedItem.title} />
            <div className={styles.details}>
              <span>{selectedItem.category}</span>
              <h3>{selectedItem.title}</h3>
              <p>High-quality printing executed with care and finished for a premium visual presentation.</p>
              <div className={styles.actions}>
                <button onClick={() => setSelectedItem(null)}>Close</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Portfolio;
