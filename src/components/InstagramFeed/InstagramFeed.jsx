import { FaInstagram } from 'react-icons/fa';
import styles from './InstagramFeed.module.css';

const feedImages = [
  'https://images.unsplash.com/photo-1495427513695-c6f11f4269c1?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1529220502053-e1af9da8d3c7?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1526178611352-e66aabf1c3d4?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=900&q=80'
];

function InstagramFeed() {
  return (
    <section className={styles.feed} id="instagram">
      <div className={styles.head}>
        <span className={styles.label}>INSTAGRAM FEED</span>
        <h2>Latest print stories from our social feed, curated for brand inspiration.</h2>
      </div>
      <div className={styles.grid}>
        {feedImages.map((src, index) => (
          <a key={index} className={styles.card} href="https://instagram.com" target="_blank" rel="noreferrer">
            <img src={src} alt={`Instagram sample ${index + 1}`} loading="lazy" />
            <div className={styles.overlay}>
              <FaInstagram />
            </div>
          </a>
        ))}
      </div>
      <a className={styles.followButton} href="https://instagram.com" target="_blank" rel="noreferrer">
        Follow on Instagram
      </a>
    </section>
  );
}

export default InstagramFeed;
