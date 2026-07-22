import Hero from '../../components/Hero/Hero.jsx';
import About from '../../components/About/About.jsx';
import Services from '../../components/Services/Services.jsx';
import Portfolio from '../../components/Portfolio/Portfolio.jsx';
import Gallery from '../../components/Gallery/Gallery.jsx';
import QuoteForm from '../../components/QuoteForm/QuoteForm.jsx';
import Testimonials from '../../components/Testimonials/Testimonials.jsx';
import Reviews from '../../components/Reviews/Reviews.jsx';
import InstagramFeed from '../../components/InstagramFeed/InstagramFeed.jsx';

function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Services />
      <Portfolio />
      <Gallery />
      <QuoteForm />
      <Testimonials />
      <Reviews />
      <InstagramFeed />
    </main>
  );
}

export default Home;
