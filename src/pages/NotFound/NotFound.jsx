import { Link } from 'react-router-dom';
import styles from './NotFound.module.css';

function NotFound() {
  return (
    <main className={styles.notFound}>
      <div className={styles.card}>
        <h1>404</h1>
        <p>Page not found. Return to the home page to explore ASSURE PRINT SOLUTION services.</p>
        <Link to="/">Back to Home</Link>
      </div>
    </main>
  );
}

export default NotFound;
