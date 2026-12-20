export default function StatusBadge({ status, className = '' }) {
  const styles = {
    available: 'bg-gallery-charcoal text-gallery-ivory border-gallery-charcoal',
    sold: 'bg-[#6F3E37] text-gallery-ivory border-[#6F3E37]',
    upcoming: 'bg-gallery-beige text-gallery-charcoal border-gallery-sand',
  };

  const labels = {
    available: 'Available',
    sold: 'SOLD',
    upcoming: 'Upcoming',
  };

  if (!status) return null;

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 text-[10px] font-medium tracking-[0.18em] uppercase border ${
        styles[status] || styles.upcoming
      } ${className}`}
    >
      {labels[status] || status}
    </span>
  );
}
