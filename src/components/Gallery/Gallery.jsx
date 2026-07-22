import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import styles from './Gallery.module.css';

const galleryImages = [
  'https://images.unsplash.com/photo-1517242023700-82d7d39a9f8f?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1483389127111-a951a6d6f788?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1506084868230-bb9d95c24759?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1552204134-957d5e39cd7a?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1444418776041-9c7e33cc5a9c?auto=format&fit=crop&w=900&q=80'
];

function Gallery() {
  return (
    <section className={styles.gallery} id="gallery">
      <div className={styles.head}>
        <span className={styles.label}>GALLERY</span>
        <h2>Explore premium print samples in a modern visual experience.</h2>
      </div>
      <Swiper
        modules={[Navigation, Pagination]}
        navigation
        pagination={{ clickable: true }}
        spaceBetween={24}
        slidesPerView={1}
        breakpoints={{
          640: { slidesPerView: 1 },
          900: { slidesPerView: 2 },
          1200: { slidesPerView: 3 }
        }}
      >
        {galleryImages.map((src, idx) => (
          <SwiperSlide key={idx}>
            <article className={styles.card}>
              <img src={src} alt={`Gallery print sample ${idx + 1}`} loading="lazy" />
              <div className={styles.meta}>
                <h3>Premium Print Sample</h3>
                <p>Zoom-ready premium finish designed for brand and event applications.</p>
              </div>
            </article>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}

export default Gallery;
