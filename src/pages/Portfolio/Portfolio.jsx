import { Helmet } from 'react-helmet';
import PortfolioSection from '../../components/Portfolio/Portfolio.jsx';

function Portfolio() {
  return (
    <main>
      <Helmet>
        <title>Portfolio | ASSURE PRINT SOLUTION</title>
      </Helmet>
      <PortfolioSection />
    </main>
  );
}

export default Portfolio;
