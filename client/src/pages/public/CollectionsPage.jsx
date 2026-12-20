import { Link } from 'react-router-dom';
import SEOHead from '../../components/common/SEOHead.jsx';
import Loader from '../../components/common/Loader.jsx';
import { useCollections } from '../../hooks/useGalleryData.js';
import { resolveImageUrl } from '../../utils/formatters.js';

export default function CollectionsPage() {
  const { collections, loading } = useCollections();

  return (
    <>
      <SEOHead title="Art Series & Collections" description="Explore Harpreet Kaur's curated bodies of work and art series." />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <p className="text-[11px] uppercase tracking-[0.24em] text-gallery-muted mb-2">
          Bodies of Work
        </p>
        <h1 className="font-serif text-5xl text-gallery-ink mb-12">Art Series / Collections</h1>

        {loading ? (
          <Loader />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {collections.map((col) => (
              <Link key={col._id || col.slug} to={`/collections/${col.slug}`} className="group block">
                <div className="bg-gallery-offwhite border border-gallery-beige aspect-[4/3] p-6 flex items-center justify-center mb-5 overflow-hidden">
                  {col.coverImage?.url ? (
                    <img
                      src={resolveImageUrl(col.coverImage.url)}
                      alt={col.name}
                      className="max-h-full max-w-full object-contain transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <span className="text-xs uppercase tracking-[0.2em] text-gallery-muted">Series</span>
                  )}
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <h2 className="font-serif text-3xl text-gallery-ink group-hover:opacity-75 transition-opacity">
                    {col.name}
                  </h2>
                  {typeof col.artworkCount === 'number' && (
                    <span className="text-[11px] uppercase tracking-[0.16em] text-gallery-muted">
                      {col.artworkCount} works
                    </span>
                  )}
                </div>
                {col.concept && (
                  <p className="text-sm text-gallery-muted mt-2 leading-relaxed max-w-xl">
                    {col.concept}
                  </p>
                )}
              </Link>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
