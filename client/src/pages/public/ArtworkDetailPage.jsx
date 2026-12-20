import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Maximize2, MessageCircle } from 'lucide-react';
import SEOHead from '../../components/common/SEOHead.jsx';
import StatusBadge from '../../components/common/StatusBadge.jsx';
import Loader from '../../components/common/Loader.jsx';
import ArtworkGrid from '../../components/gallery/ArtworkGrid.jsx';
import ImageZoomLightbox from '../../components/gallery/ImageZoomLightbox.jsx';
import EnquiryForm from '../../components/forms/EnquiryForm.jsx';
import { api } from '../../services/api.js';
import { useSiteSettings } from '../../context/SiteSettingsContext.jsx';
import { DEMO_ARTWORKS } from '../../utils/demoData.js';
import {
  buildWhatsAppUrl,
  formatDimensions,
  formatPrice,
  resolveImageUrl,
} from '../../utils/formatters.js';

export default function ArtworkDetailPage() {
  const { slug } = useParams();
  const { settings } = useSiteSettings();
  const [artwork, setArtwork] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeIdx, setActiveIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [showEnquiry, setShowEnquiry] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setActiveIdx(0);
    setShowEnquiry(false);

    api
      .get(`/artworks/${slug}`)
      .then((res) => {
        if (!active) return;
        setArtwork(res.data?.data?.artwork || null);
        setRelated(res.data?.data?.related || []);
      })
      .catch(() => {
        if (!active) return;
        const found = DEMO_ARTWORKS.find((a) => a.slug === slug);
        setArtwork(found || null);
        if (found) {
          setRelated(
            DEMO_ARTWORKS.filter(
              (a) => a.slug !== slug && a.collection?.slug === found.collection?.slug
            ).slice(0, 3)
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) return <Loader />;

  if (!artwork) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-28 text-center">
        <h1 className="font-serif text-4xl text-gallery-ink mb-4">Artwork Not Found</h1>
        <Link to="/artworks" className="text-xs uppercase tracking-[0.2em] underline">
          Return to Portfolio
        </Link>
      </div>
    );
  }

  const images = artwork.images || [];
  const activeImage = images[activeIdx] || images[0];
  const dims = formatDimensions(artwork.dimensions);
  const isSold = artwork.status === 'sold';
  const waUrl = buildWhatsAppUrl(
    settings.contactInfo?.whatsapp,
    `Hello Harpreet, I am interested in "${artwork.title}" (${artwork.medium || ''}).`
  );

  return (
    <>
      <SEOHead
        title={artwork.seo?.metaTitle || artwork.title}
        description={artwork.seo?.metaDescription || artwork.description}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12 lg:py-16">
        <Link
          to="/artworks"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-gallery-muted hover:text-gallery-ink mb-10"
        >
          <ArrowLeft size={14} /> Back to Portfolio
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Image viewer */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative bg-gallery-offwhite border border-gallery-beige p-5 sm:p-8 flex items-center justify-center min-h-[420px] max-h-[78vh]">
              {activeImage?.url ? (
                <img
                  src={resolveImageUrl(activeImage.url)}
                  alt={activeImage.caption || artwork.title}
                  onClick={() => setLightboxOpen(true)}
                  className="max-h-[68vh] w-auto max-w-full object-contain cursor-zoom-in"
                />
              ) : (
                <span className="text-xs uppercase tracking-[0.2em] text-gallery-muted">No Image</span>
              )}

              {activeImage?.url && (
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="absolute bottom-4 right-4 bg-gallery-ivory/90 border border-gallery-sand px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] inline-flex items-center gap-1.5 hover:bg-gallery-charcoal hover:text-gallery-ivory transition-colors"
                >
                  <Maximize2 size={12} /> Zoom
                </button>
              )}
            </div>

            {images.length > 1 && (
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-3">
                {images.map((img, i) => (
                  <button
                    key={img._id || i}
                    type="button"
                    onClick={() => setActiveIdx(i)}
                    className={`bg-gallery-offwhite border p-1.5 aspect-square flex items-center justify-center ${
                      i === activeIdx ? 'border-gallery-ink' : 'border-gallery-beige hover:border-gallery-sand'
                    }`}
                  >
                    <img
                      src={resolveImageUrl(img.url)}
                      alt={img.caption || `Detail ${i + 1}`}
                      className="max-h-full max-w-full object-contain"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details & Enquiry */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-3">
              <StatusBadge status={artwork.status} />
              {artwork.category && (
                <span className="text-[10px] uppercase tracking-[0.2em] text-gallery-muted">
                  {artwork.category} artwork
                </span>
              )}
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl text-gallery-ink leading-tight">
              {artwork.title}
            </h1>

            {artwork.collection?.name && (
              <Link
                to={`/collections/${artwork.collection.slug}`}
                className="inline-block text-xs uppercase tracking-[0.18em] text-gallery-muted hover:text-gallery-ink underline underline-offset-4"
              >
                Series: {artwork.collection.name}
              </Link>
            )}

            <dl className="divide-y divide-gallery-beige border-y border-gallery-beige text-sm">
              {artwork.medium && (
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-gallery-muted">Medium</dt>
                  <dd className="text-gallery-ink text-right">{artwork.medium}</dd>
                </div>
              )}
              {dims && (
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-gallery-muted">Dimensions</dt>
                  <dd className="text-gallery-ink text-right">{dims}</dd>
                </div>
              )}
              {artwork.year && (
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-gallery-muted">Year</dt>
                  <dd className="text-gallery-ink text-right">{artwork.year}</dd>
                </div>
              )}
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-gallery-muted">Price</dt>
                <dd className="text-gallery-ink font-medium text-right">
                  {isSold ? 'SOLD' : formatPrice(artwork.price, artwork.currency, artwork.showPrice)}
                </dd>
              </div>
            </dl>

            {artwork.description && (
              <p className="text-sm sm:text-base text-gallery-charcoal/85 leading-relaxed">
                {artwork.description}
              </p>
            )}

            {/* Actions */}
            {isSold ? (
              <div className="p-4 bg-gallery-offwhite border border-gallery-sand text-sm text-gallery-muted">
                This artwork has been sold and belongs to a private collection. Purchase options are disabled.
              </div>
            ) : (
              <div className="space-y-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowEnquiry((s) => !s)}
                  className="w-full py-3.5 bg-gallery-charcoal text-gallery-ivory text-xs uppercase tracking-[0.2em] hover:bg-gallery-ink transition-colors"
                >
                  {artwork.status === 'upcoming'
                    ? 'Register Interest in This Work'
                    : 'Enquire About This Artwork'}
                </button>
                {waUrl && (
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-3.5 border border-gallery-charcoal text-gallery-charcoal text-xs uppercase tracking-[0.2em] inline-flex items-center justify-center gap-2 hover:bg-gallery-charcoal hover:text-gallery-ivory transition-colors"
                  >
                    <MessageCircle size={15} /> Enquire via WhatsApp
                  </a>
                )}
              </div>
            )}

            {showEnquiry && !isSold && (
              <div className="pt-6 border-t border-gallery-beige">
                <h2 className="font-serif text-2xl text-gallery-ink mb-4">Artwork Enquiry</h2>
                <EnquiryForm
                  type="artwork"
                  artworkId={artwork._id}
                  artworkTitle={artwork.title}
                />
              </div>
            )}
          </div>
        </div>

        {/* Related works */}
        {related.length > 0 && (
          <section className="mt-24 pt-16 border-t border-gallery-beige">
            <h2 className="font-serif text-3xl text-gallery-ink mb-10">Related Works</h2>
            <ArtworkGrid artworks={related} />
          </section>
        )}
      </div>

      {lightboxOpen && (
        <ImageZoomLightbox
          images={images}
          initialIndex={activeIdx}
          onClose={() => setLightboxOpen(false)}
        />
      )}
    </>
  );
}
