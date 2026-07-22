import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import AOS from 'aos';
import { Helmet } from 'react-helmet';
import Navbar from './components/Navbar/Navbar.jsx';
import Footer from './components/Footer/Footer.jsx';
import ScrollTop from './components/ScrollTop/ScrollTop.jsx';
import FloatingButtons from './components/FloatingButtons/FloatingButtons.jsx';
import ThemeSwitcher from './components/ThemeSwitcher/ThemeSwitcher.jsx';
import Home from './pages/Home/Home.jsx';
import About from './pages/About/About.jsx';
import Services from './pages/Services/Services.jsx';
import Portfolio from './pages/Portfolio/Portfolio.jsx';
import Gallery from './pages/Gallery/Gallery.jsx';
import Quote from './pages/Quote/Quote.jsx';
import Reviews from './pages/Reviews/Reviews.jsx';
import Contact from './pages/Contact/Contact.jsx';
import NotFound from './pages/NotFound/NotFound.jsx';
import styles from './styles/App.module.css';

function App() {
  const location = useLocation();

  useEffect(() => {
    AOS.init({ duration: 900, once: true, offset: 120 });
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className={styles.app}>
      <Helmet>
        <title>ASSURE PRINT SOLUTION | Premium Printing Services</title>
        <meta
          name="description"
          content="ASSURE PRINT SOLUTION offers premium printing services in Pune with modern design, fast delivery and custom packaging."
        />
        <meta property="og:title" content="ASSURE PRINT SOLUTION" />
        <meta property="og:description" content="Premium printing services for business cards, brochures, packaging boxes and banners." />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>
      <Navbar />
      <ThemeSwitcher />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/quote" element={<Quote />} />
        <Route path="/reviews" element={<Reviews />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
      <ScrollTop />
      <FloatingButtons />
    </div>
  );
}

export default App;
