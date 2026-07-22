import styles from './BrochureDownload.module.css';

function BrochureDownload() {
  return (
    <section className={styles.download} id="brochure-download">
      <div className={styles.wrapper}>
        <div>
          <span className={styles.label}>DOWNLOAD BROCHURE</span>
          <h2>Get our full service brochure with pricing, materials and production capabilities.</h2>
        </div>
        <a className={styles.button} href="/brochure.pdf" download>
          Download Brochure
        </a>
      </div>
    </section>
  );
}

export default BrochureDownload;
