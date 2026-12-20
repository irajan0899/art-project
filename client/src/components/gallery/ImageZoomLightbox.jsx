import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import { resolveImageUrl } from '../../utils/formatters.js';

export default function ImageZoomLightbox({ images = [], initialIndex = 0, onClose }) {
  const [index, setIndex] = useState(initialIndex);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setIndex((i) => (i + 1) % images.length);
      if (e.key === 'ArrowLeft') setIndex((i) => (i - 1 + images.length) % images.length);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [images.length, onClose]);

  if (!images.length) return null;
  const current = images[index];

  return (
    <div
      className="fixed inset-0 z-50 bg-gallery-ink/95 flex flex-col items-center justify-center p-4 md:p-8"
      role="dialog"
      aria-modal="true"
    >
      <div className="absolute top-4 right-4 flex items-center gap-3">
        <button
          type="button"
          onClick={() => setZoomed((z) => !z)}
          className="p-2.5 text-gallery-ivory/80 hover:text-gallery-ivory border border-gallery-ivory/20"
          aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
        >
          {zoomed ? <ZoomOut size={18} /> : <ZoomIn size={18} />}
        </button>
        <button
          type="button"
          onClick={onClose}
          className="p-2.5 text-gallery-ivory/80 hover:text-gallery-ivory border border-gallery-ivory/20"
          aria-label="Close lightbox"
        >
          <X size={18} />
        </button>
      </div>

      {images.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => {
              setZoomed(false);
              setIndex((i) => (i - 1 + images.length) % images.length);
            }}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-2.5 text-gallery-ivory/80 hover:text-gallery-ivory border border-gallery-ivory/20"
            aria-label="Previous image"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            type="button"
            onClick={() => {
              setZoomed(false);
              setIndex((i) => (i + 1) % images.length);
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-2.5 text-gallery-ivory/80 hover:text-gallery-ivory border border-gallery-ivory/20"
            aria-label="Next image"
          >
            <ChevronRight size={20} />
          </button>
        </>
      )}

      <div className="max-h-[82vh] max-w-[90vw] overflow-auto flex items-center justify-center">
        <img
          src={resolveImageUrl(current.url)}
          alt={current.caption || 'Artwork view'}
          onClick={() => setZoomed((z) => !z)}
          className={`transition-transform duration-300 cursor-zoom-in ${
            zoomed ? 'scale-150 cursor-zoom-out' : 'max-h-[80vh] w-auto object-contain'
          }`}
        />
      </div>

      {current.caption && (
        <p className="mt-4 text-xs tracking-[0.14em] uppercase text-gallery-ivory/70">
          {current.caption}
        </p>
      )}
    </div>
  );
}
