import SEOHead from '../../components/common/SEOHead.jsx';
import ArtworkGrid from '../../components/gallery/ArtworkGrid.jsx';
import Loader from '../../components/common/Loader.jsx';
import { useArtworks } from '../../hooks/useGalleryData.js';

export default function AvailableArtworksPage() {
  const { artworks, loading } = useArtworks({ status: 'available' });

  return (
    <>
      <SEOHead title="Available Artworks" description="Original paintings currently available for acquisition from Harpreet Kaur." />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <p className="text-[11px] uppercase tracking-[0.24em] text-gallery-muted mb-2">
          Available for Acquisition
        </p>
        <h1 className="font-serif text-5xl text-gallery-ink mb-4">Available Artworks</h1>
        <p className="text-sm text-gallery-muted max-w-xl mb-12">
          Each original painting is accompanied by direct collector enquiry via email or WhatsApp. Click any work to view details and high-resolution close-ups.
        </p>

        {loading ? (
          <Loader />
        ) : (
          <ArtworkGrid artworks={artworks} emptyMessage="All current works have been collected. New pieces are released regularly." />
        )}
      </div>
    </>
  );
}
