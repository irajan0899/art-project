import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import SEOHead from '../../components/common/SEOHead.jsx';
import ArtworkGrid from '../../components/gallery/ArtworkGrid.jsx';
import Loader from '../../components/common/Loader.jsx';
import { useSiteSettings } from '../../context/SiteSettingsContext.jsx';
import { useArtworks, useCollections, useExhibitions } from '../../hooks/useGalleryData.js';
import { getPrimaryImage, resolveImageUrl } from '../../utils/formatters.js';

export default function HomePage() {
  const { settings } = useSiteSettings();
  const { artworks: featuredArtworks, loading: loadingArt, isDemo } = useArtworks({ featured: 'true' });
  const { collections } = useCollections();
  const { exhibitions } = useExhibitions();

  const heroArtwork = featuredArtworks[0];
  const heroImage = resolveImageUrl(
    settings.heroSettings?.backgroundImage?.url || getPrimaryImage(heroArtwork)?.url
  );

  return (
    <>
      <SEOHead
        title="Home"
        description="Official contemporary art gallery and portfolio of Harpreet Kaur — figurative and symbolic acrylic and watercolour paintings."
      />

      {isDemo && (
        <div className="bg-gallery-beige/60 border-b border-gallery-sand text-center py-2 px-4 text-[11px] tracking-[0.12em] uppercase text-gallery-charcoal">
          Preview Mode — displaying sample gallery collection until MongoDB is connected and seeded.
        </div>
      )}

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 pt-14 pb-24 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-6 space-y-6"
        >
          <p className="text-[11px] uppercase tracking-[0.26em] text-gallery-muted">
            {settings.location || 'Yamunanagar, Haryana, India'}
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-[1.06] text-gallery-ink">
            {settings.heroSettings?.headline || settings.artistName || 'Harpreet Kaur'}
          </h1>
          <p className="text-xs uppercase tracking-[0.22em] text-gallery-muted">
            {settings.heroSettings?.subheadline || settings.tagline}
          </p>
          <p className="text-base text-gallery-charcoal/85 leading-relaxed max-w-lg pt-2">
            {settings.shortIntro}
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-4">
            <Link
              to="/artworks"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-gallery-charcoal text-gallery-ivory text-xs uppercase tracking-[0.2em] hover:bg-gallery-ink transition-colors"
            >
              Explore Artworks <ArrowRight size={14} />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 border border-gallery-charcoal text-gallery-charcoal text-xs uppercase tracking-[0.2em] hover:bg-gallery-charcoal hover:text-gallery-ivory transition-colors"
            >
              Enquire
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.1 }}
          className="lg:col-span-6"
        >
          <Link
            to={heroArtwork ? `/artworks/${heroArtwork.slug}` : '/artworks'}
            className="block bg-gallery-offwhite border border-gallery-beige p-5 sm:p-8 aspect-[4/5] flex items-center justify-center group"
          >
            {heroImage ? (
              <img
                src={heroImage}
                alt={heroArtwork?.title || 'Featured artwork'}
                className="max-h-full max-w-full w-auto h-auto object-contain transition-transform duration-700 group-hover:scale-[1.02]"
              />
            ) : (
              <span className="text-xs uppercase tracking-[0.2em] text-gallery-muted">
                Featured Artwork
              </span>
            )}
          </Link>
          {heroArtwork && (
            <p className="mt-3 text-right text-[11px] uppercase tracking-[0.16em] text-gallery-muted">
              Featured — {heroArtwork.title} ({heroArtwork.year})
            </p>
          )}
        </motion.div>
      </section>

      {/* Selected Artworks */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20 border-t border-gallery-beige">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-gallery-muted mb-2">
              Curated Selection
            </p>
            <h2 className="font-serif text-4xl text-gallery-ink">Selected Artworks</h2>
          </div>
          <Link
            to="/artworks"
            className="text-xs uppercase tracking-[0.18em] text-gallery-charcoal border-b border-gallery-charcoal pb-1 hover:opacity-70"
          >
            View Complete Portfolio
          </Link>
        </div>

        {loadingArt ? (
          <Loader />
        ) : (
          <ArtworkGrid artworks={featuredArtworks.slice(0, 6)} />
        )}
      </section>

      {/* Featured Art Collections */}
      <section className="bg-gallery-offwhite border-y border-gallery-beige py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-gallery-muted mb-2">
                Bodies of Work
              </p>
              <h2 className="font-serif text-4xl text-gallery-ink">Art Series &amp; Collections</h2>
            </div>
            <Link
              to="/collections"
              className="text-xs uppercase tracking-[0.18em] text-gallery-charcoal border-b border-gallery-charcoal pb-1 hover:opacity-70"
            >
              All Collections
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {collections.slice(0, 4).map((col) => (
              <Link key={col._id || col.slug} to={`/collections/${col.slug}`} className="group block">
                <div className="bg-gallery-ivory border border-gallery-beige aspect-[4/5] p-4 flex items-center justify-center mb-4 overflow-hidden">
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
                <h3 className="font-serif text-xl text-gallery-ink group-hover:opacity-75 transition-opacity">
                  {col.name}
                </h3>
                <p className="text-xs text-gallery-muted mt-1 line-clamp-2">{col.concept}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Selected Exhibitions */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <p className="text-[11px] uppercase tracking-[0.22em] text-gallery-muted mb-2">
              Recognition
            </p>
            <h2 className="font-serif text-4xl text-gallery-ink mb-4">
              Selected Exhibitions
            </h2>
            <p className="text-sm text-gallery-muted leading-relaxed mb-6">
              Solo presentations, group showcases, juried selections, and awards recognising the artistic practice.
            </p>
            <Link
              to="/exhibitions"
              className="text-xs uppercase tracking-[0.18em] text-gallery-charcoal border-b border-gallery-charcoal pb-1 hover:opacity-70"
            >
              View Full CV &amp; Archive
            </Link>
          </div>

          <div className="lg:col-span-8 divide-y divide-gallery-beige border-t border-b border-gallery-beige">
            {exhibitions.slice(0, 4).map((ex) => (
              <div key={ex._id || ex.title} className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="font-serif text-2xl text-gallery-ink">{ex.title}</h3>
                  <p className="text-xs text-gallery-muted mt-0.5">
                    {[ex.venue, ex.location].filter(Boolean).join(' · ')}
                  </p>
                </div>
                <div className="text-left sm:text-right">
                  <span className="text-xs uppercase tracking-[0.16em] text-gallery-charcoal">{ex.year}</span>
                  <p className="text-[10px] uppercase tracking-[0.18em] text-gallery-muted">{ex.type}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Commission / Contact Callout */}
      <section className="max-w-5xl mx-auto px-6 py-20 text-center border-t border-gallery-beige">
        <p className="text-[11px] uppercase tracking-[0.24em] text-gallery-muted mb-3">
          Collectors &amp; Galleries
        </p>
        <h2 className="font-serif text-4xl sm:text-5xl text-gallery-ink mb-5">
          Enquire About Original Works or Commissions
        </h2>
        <p className="text-sm text-gallery-muted max-w-xl mx-auto leading-relaxed mb-8">
          Available paintings can be acquired through direct collector enquiry. Selective commissions are considered where the concept aligns with the artist&apos;s meditative practice.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            to="/artworks/available"
            className="px-7 py-3.5 bg-gallery-charcoal text-gallery-ivory text-xs uppercase tracking-[0.2em] hover:bg-gallery-ink transition-colors"
          >
            Available Artworks
          </Link>
          <Link
            to="/commissions"
            className="px-7 py-3.5 border border-gallery-charcoal text-gallery-charcoal text-xs uppercase tracking-[0.2em] hover:bg-gallery-charcoal hover:text-gallery-ivory transition-colors"
          >
            Commission Enquiry
          </Link>
        </div>
      </section>
    </>
  );
}
