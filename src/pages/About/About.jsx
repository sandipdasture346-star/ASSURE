import { Helmet } from 'react-helmet';
import AboutSection from '../../components/About/About.jsx';
import InstagramFeed from '../../components/InstagramFeed/InstagramFeed.jsx';

function About() {
  return (
    <main>
      <Helmet>
        <title>About | ASSURE PRINT SOLUTION</title>
      </Helmet>
      <AboutSection />
      <InstagramFeed />
    </main>
  );
}

export default About;
