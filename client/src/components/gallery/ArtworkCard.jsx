import { Link } from 'react-router-dom';
import StatusBadge from '../common/StatusBadge.jsx';
import { formatDimensions, formatPrice, getPrimaryImage, resolveImageUrl } from '../../utils/formatters.js';

export default function ArtworkCard({ artwork }) {
  const primaryImage = getPrimaryImage(artwork);
  const imgSrc = resolveImageUrl(primaryImage?.url);
  const dims = formatDimensions(artwork.dimensions);

  return (
    <Link
      to={`/artworks/${artwork.slug}`}
      className="group block focus:outline-none"
    >
      <div className="relative bg-gallery-offwhite border border-gallery-beige/70 overflow-hidden aspect-[4/5] flex items-center justify-center p-4 transition-colors group-hover:border-gallery-sand">
        {imgSrc ? (
          <img
            src={imgSrc}
            alt={primaryImage?.caption || artwork.title}
            loading="lazy"
            className="max-h-full max-w-full w-auto h-auto object-contain transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <span className="text-xs uppercase tracking-[0.2em] text-gallery-muted">No Image</span>
        )}

        <div className="absolute top-3 left-3">
          <StatusBadge status={artwork.status} />
        </div>
      </div>

      <div className="pt-4 space-y-1">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-serif text-xl text-gallery-ink group-hover:opacity-75 transition-opacity">
            {artwork.title}
          </h3>
          {artwork.year && (
            <span className="text-xs text-gallery-muted pt-1">{artwork.year}</span>
          )}
        </div>

        <p className="text-xs text-gallery-muted">
          {[artwork.medium, dims].filter(Boolean).join(' · ')}
        </p>

        <p className="text-xs tracking-[0.06em] text-gallery-charcoal pt-0.5">
          {artwork.status === 'sold'
            ? 'Private Collection'
            : formatPrice(artwork.price, artwork.currency, artwork.showPrice)}
        </p>
      </div>
    </Link>
  );
}
