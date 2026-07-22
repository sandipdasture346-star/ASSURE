import { Helmet } from 'react-helmet';
import GallerySection from '../../components/Gallery/Gallery.jsx';

function Gallery() {
  return (
    <main>
      <Helmet>
        <title>Gallery | ASSURE PRINT SOLUTION</title>
      </Helmet>
      <GallerySection />
    </main>
  );
}

export default Gallery;
