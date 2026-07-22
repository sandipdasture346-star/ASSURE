import { Helmet } from 'react-helmet';
import ContactSection from '../../components/Contact/Contact.jsx';

function Contact() {
  return (
    <main>
      <Helmet>
        <title>Contact | ASSURE PRINT SOLUTION</title>
      </Helmet>
      <ContactSection />
    </main>
  );
}

export default Contact;
