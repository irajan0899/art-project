import { useState } from 'react';
import { Link } from 'react-router-dom';
import SEOHead from '../../components/common/SEOHead.jsx';
import ArtworkFilters from '../../components/gallery/ArtworkFilters.jsx';
import ArtworkGrid from '../../components/gallery/ArtworkGrid.jsx';
import Loader from '../../components/common/Loader.jsx';
import { useArtworks, useCollections } from '../../hooks/useGalleryData.js';

export default function PortfolioPage() {
  const [filters, setFilters] = useState({
    status: '',
    collection: '',
    category: '',
    medium: '',
  });

  const activeParams = Object.fromEntries(Object.entries(filters).filter(([, v]) => v));
  const { artworks, mediums, loading } = useArtworks(activeParams);
  const { collections } = useCollections();

  function handleChange(key, value) {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }

  function handleReset() {
    setFilters({ status: '', collection: '', category: '', medium: '' });
  }

  return (
    <>
      <SEOHead title="Artworks & Portfolio" description="Complete portfolio of original acrylic, watercolour, and commissioned paintings by Harpreet Kaur." />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-gallery-muted mb-2">
              Complete Archive
            </p>
            <h1 className="font-serif text-5xl text-gallery-ink">Artworks / Portfolio</h1>
          </div>
          <div className="flex gap-5 text-xs uppercase tracking-[0.16em]">
            <Link to="/artworks/available" className="text-gallery-muted hover:text-gallery-ink">Available</Link>
            <Link to="/artworks/sold" className="text-gallery-muted hover:text-gallery-ink">Sold</Link>
            <Link to="/commissions" className="text-gallery-muted hover:text-gallery-ink">Commissions</Link>
          </div>
        </div>

        <ArtworkFilters
          collections={collections}
          mediums={mediums}
          filters={filters}
          onChange={handleChange}
          onReset={handleReset}
        />

        {loading ? <Loader /> : <ArtworkGrid artworks={artworks} />}
      </div>
    </>
  );
}
