import SEOHead from '../../components/common/SEOHead.jsx';
import ArtworkGrid from '../../components/gallery/ArtworkGrid.jsx';
import Loader from '../../components/common/Loader.jsx';
import { useArtworks } from '../../hooks/useGalleryData.js';

export default function SoldArtworksPage() {
  const { artworks, loading } = useArtworks({ status: 'sold' });

  return (
    <>
      <SEOHead title="Sold Artworks" description="Archive of previously collected paintings by Harpreet Kaur." />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <p className="text-[11px] uppercase tracking-[0.24em] text-gallery-muted mb-2">
          Private Collections
        </p>
        <h1 className="font-serif text-5xl text-gallery-ink mb-4">Sold Artworks</h1>
        <p className="text-sm text-gallery-muted max-w-xl mb-12">
          These paintings have found homes in private collections. Purchase options are automatically disabled while the works remain visible as part of the artist&apos;s archive.
        </p>

        {loading ? <Loader /> : <ArtworkGrid artworks={artworks} emptyMessage="No sold works archived yet." />}
      </div>
    </>
  );
}
