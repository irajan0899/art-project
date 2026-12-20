import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import SEOHead from '../../components/common/SEOHead.jsx';
import ArtworkGrid from '../../components/gallery/ArtworkGrid.jsx';
import Loader from '../../components/common/Loader.jsx';
import { api } from '../../services/api.js';
import { DEMO_ARTWORKS, DEMO_COLLECTIONS } from '../../utils/demoData.js';

export default function CollectionDetailPage() {
  const { slug } = useParams();
  const [collection, setCollection] = useState(null);
  const [artworks, setArtworks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    api
      .get(`/collections/${slug}`)
      .then((res) => {
        if (!active) return;
        setCollection(res.data?.data?.collection || null);
        setArtworks(res.data?.data?.artworks || []);
      })
      .catch(() => {
        if (!active) return;
        const found = DEMO_COLLECTIONS.find((c) => c.slug === slug);
        setCollection(found || null);
        setArtworks(DEMO_ARTWORKS.filter((a) => a.collection?.slug === slug));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) return <Loader />;

  if (!collection) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-28 text-center">
        <h1 className="font-serif text-4xl text-gallery-ink mb-4">Collection Not Found</h1>
        <Link to="/collections" className="text-xs uppercase tracking-[0.2em] underline">
          Back to Collections
        </Link>
      </div>
    );
  }

  return (
    <>
      <SEOHead title={collection.name} description={collection.concept} />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14">
        <Link
          to="/collections"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-gallery-muted hover:text-gallery-ink mb-10"
        >
          <ArrowLeft size={14} /> All Collections
        </Link>

        <div className="max-w-2xl mb-14">
          <p className="text-[11px] uppercase tracking-[0.24em] text-gallery-muted mb-2">
            Art Series
          </p>
          <h1 className="font-serif text-5xl text-gallery-ink mb-5">{collection.name}</h1>
          {collection.concept && (
            <p className="text-base text-gallery-charcoal/85 leading-relaxed">{collection.concept}</p>
          )}
        </div>

        <ArtworkGrid artworks={artworks} emptyMessage="No artworks published in this series yet." />
      </div>
    </>
  );
}
