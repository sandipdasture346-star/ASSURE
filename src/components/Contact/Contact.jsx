import styles from './Contact.module.css';

function Contact() {
  return (
    <section className={styles.contact} id="contact-section">
      <div className={styles.wrapper}>
        <div className={styles.details}>
          <span className={styles.label}>CONTACT US</span>
          <h2>Reach ASSURE PRINT SOLUTION for fast quotes and expert print support.</h2>
          <div className={styles.items}>
            <div>
              <strong>Phone</strong>
              <p><a href="tel:+919112143889">+91 9112143889</a></p>
            </div>
            <div>
              <strong>Email</strong>
              <p><a href="mailto:contact@assureprintsolution.com">contact@assureprintsolution.com</a></p>
            </div>
            <div>
              <strong>Address</strong>
              <p>Shaniwar Peth, Pune</p>
            </div>
            <div>
              <strong>Working Hours</strong>
              <p>Mon - Sat: 09:00 AM - 07:00 PM</p>
            </div>
          </div>
        </div>
        <div className={styles.map}>
          <iframe
            title="ASSURE PRINT SOLUTION location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.667880702359!2d73.85692317485007!3d18.516726487346607!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bf65f11ac5db%3A0x87fe88d1bf5fef9!2sShaniwar%20Peth%2C%20Pune%2C%20Maharashtra%20411001!5e0!3m2!1sen!2sin!4v1700490406059!5m2!1sen!2sin"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </section>
  );
}

export default Contact;
