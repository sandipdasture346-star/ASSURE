import styles from './Reviews.module.css';

const reviewCards = [
  { author: 'Google Review', platform: 'Google', text: 'Best print service in Pune. Quality materials and excellent customer support.', rating: 5 },
  { author: 'Customer Review', platform: 'Google', text: 'The brochure print came out sharp and luxurious. Very professional collaboration.', rating: 5 },
  { author: 'Verified Client', platform: 'Google', text: 'Fast turnaround, responsive team and premium finish on our packaging order.', rating: 5 }
];

function Reviews() {
  return (
    <section className={styles.reviews} id="reviews">
      <div className={styles.head}>
        <span className={styles.label}>GOOGLE REVIEWS</span>
        <h2>Customers share their experience with our printing production and service.</h2>
      </div>
      <div className={styles.grid}>
        {reviewCards.map((item, index) => (
          <article className={styles.card} key={`${item.author}-${index}`}>
            <div className={styles.rating}>
              <span>★★★★★</span>
              <strong>{item.platform}</strong>
            </div>
            <p>{item.text}</p>
            <div className={styles.profile}>
              <div className={styles.avatar}>{item.author.charAt(0)}</div>
              <div>
                <h3>{item.author}</h3>
                <small>Trusted client feedback</small>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Reviews;
