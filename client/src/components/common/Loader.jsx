export default function Loader({ label = 'Loading gallery...' }) {
  return (
    <div className="py-24 flex flex-col items-center justify-center gap-4 text-gallery-muted">
      <div className="h-8 w-8 rounded-full border border-gallery-sand border-t-gallery-charcoal animate-spin" />
      <p className="text-xs tracking-[0.2em] uppercase">{label}</p>
    </div>
  );
}
