import ArtworkCard from './ArtworkCard.jsx';

export default function ArtworkGrid({ artworks, emptyMessage = 'No artworks found matching your selection.' }) {
  if (!artworks?.length) {
    return (
      <div className="py-20 text-center border border-dashed border-gallery-sand bg-gallery-offwhite/50">
        <p className="font-serif text-2xl text-gallery-ink mb-2">Nothing to show yet</p>
        <p className="text-sm text-gallery-muted">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
      {artworks.map((artwork) => (
        <ArtworkCard key={artwork._id || artwork.slug} artwork={artwork} />
      ))}
    </div>
  );
}
