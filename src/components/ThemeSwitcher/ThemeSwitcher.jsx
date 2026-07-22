import { useEffect, useState } from 'react';
import { FaMoon, FaSun } from 'react-icons/fa';
import styles from './ThemeSwitcher.module.css';

function ThemeSwitcher() {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const saved = localStorage.getItem('assure-theme');
    if (saved) {
      setTheme(saved);
      document.documentElement.className = `${saved}-theme`;
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    document.documentElement.className = `${nextTheme}-theme`;
    localStorage.setItem('assure-theme', nextTheme);
  };

  return (
    <button className={styles.switcher} type="button" onClick={toggleTheme} aria-label="Toggle theme">
      {theme === 'light' ? <FaMoon /> : <FaSun />}
    </button>
  );
}

export default ThemeSwitcher;
