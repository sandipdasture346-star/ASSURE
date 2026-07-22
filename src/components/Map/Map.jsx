import styles from './Map.module.css';

function Map() {
  return (
    <div className={styles.mapContainer}>
      <iframe
        title="ASSURE PRINT SOLUTION map"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.667880702359!2d73.85692317485007!3d18.516726487346607!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bf65f11ac5db%3A0x87fe88d1bf5fef9!2sShaniwar%20Peth%2C%20Pune%2C%20Maharashtra%20411001!5e0!3m2!1sen!2sin!4v1700490406059!5m2!1sen!2sin"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}

export default Map;
