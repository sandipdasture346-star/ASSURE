import { Helmet } from 'react-helmet';
import QuoteForm from '../../components/QuoteForm/QuoteForm.jsx';

function Quote() {
  return (
    <main>
      <Helmet>
        <title>Request Quote | ASSURE PRINT SOLUTION</title>
      </Helmet>
      <QuoteForm />
    </main>
  );
}

export default Quote;
