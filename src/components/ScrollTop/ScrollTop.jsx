import { useEffect, useState } from 'react';
import { FaChevronUp } from 'react-icons/fa';
import styles from './ScrollTop.module.css';

function ScrollTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 420);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <button
      type="button"
      className={`${styles.topButton} ${visible ? styles.visible : ''}`}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll to top"
    >
      <FaChevronUp />
    </button>
  );
}

export default ScrollTop;
