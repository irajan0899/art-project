export default function ArtworkFilters({
  collections = [],
  mediums = [],
  filters,
  onChange,
  onReset,
  showStatus = true,
}) {
  const selectClass =
    'bg-gallery-ivory border border-gallery-sand px-3.5 py-2.5 text-xs tracking-[0.1em] uppercase text-gallery-charcoal focus:outline-none focus:border-gallery-charcoal';

  return (
    <div className="flex flex-wrap items-center gap-3 pb-8 mb-10 border-b border-gallery-beige">
      {showStatus && (
        <select
          value={filters.status}
          onChange={(e) => onChange('status', e.target.value)}
          className={selectClass}
          aria-label="Filter by availability"
        >
          <option value="">All Status</option>
          <option value="available">Available</option>
          <option value="sold">Sold</option>
          <option value="upcoming">Upcoming</option>
        </select>
      )}

      <select
        value={filters.collection}
        onChange={(e) => onChange('collection', e.target.value)}
        className={selectClass}
        aria-label="Filter by collection"
      >
        <option value="">All Collections</option>
        {collections.map((c) => (
          <option key={c._id || c.slug} value={c.slug}>
            {c.name}
          </option>
        ))}
      </select>

      <select
        value={filters.category}
        onChange={(e) => onChange('category', e.target.value)}
        className={selectClass}
        aria-label="Filter by category"
      >
        <option value="">All Categories</option>
        <option value="original">Original Artworks</option>
        <option value="custom">Custom Artworks</option>
        <option value="commission">Art Commissions</option>
      </select>

      <select
        value={filters.medium}
        onChange={(e) => onChange('medium', e.target.value)}
        className={selectClass}
        aria-label="Filter by medium"
      >
        <option value="">All Mediums</option>
        {mediums.map((m) => (
          <option key={m} value={m}>
            {m}
          </option>
        ))}
      </select>

      <button
        type="button"
        onClick={onReset}
        className="ml-auto text-[11px] uppercase tracking-[0.18em] text-gallery-muted hover:text-gallery-ink underline underline-offset-4"
      >
        Reset
      </button>
    </div>
  );
}
