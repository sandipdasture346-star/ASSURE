import { Helmet } from 'react-helmet';
import ReviewsSection from '../../components/Reviews/Reviews.jsx';
import TestimonialsSection from '../../components/Testimonials/Testimonials.jsx';

function Reviews() {
  return (
    <main>
      <Helmet>
        <title>Reviews | ASSURE PRINT SOLUTION</title>
      </Helmet>
      <TestimonialsSection />
      <ReviewsSection />
    </main>
  );
}

export default Reviews;
