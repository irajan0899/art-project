import { useState } from 'react';
import SEOHead from '../../components/common/SEOHead.jsx';
import Loader from '../../components/common/Loader.jsx';
import { useExhibitions } from '../../hooks/useGalleryData.js';

const TYPES = [
  { id: '', label: 'All' },
  { id: 'solo', label: 'Solo Exhibitions' },
  { id: 'group', label: 'Group Exhibitions' },
  { id: 'juried', label: 'Juried Selections' },
  { id: 'award', label: 'Awards & Recognition' },
];

export default function ExhibitionsPage() {
  const { exhibitions, loading } = useExhibitions();
  const [selectedType, setSelectedType] = useState('');

  const visible = selectedType
    ? exhibitions.filter((e) => e.type === selectedType)
    : exhibitions;

  return (
    <>
      <SEOHead title="Exhibitions & Recognition" description="Solo, group, juried exhibitions and awards of Harpreet Kaur." />

      <div className="max-w-6xl mx-auto px-6 lg:px-10 py-16">
        <p className="text-[11px] uppercase tracking-[0.24em] text-gallery-muted mb-2">
          CV &amp; Archive
        </p>
        <h1 className="font-serif text-5xl text-gallery-ink mb-10">
          Exhibitions &amp; Recognition
        </h1>

        <div className="flex flex-wrap gap-3 pb-8 mb-8 border-b border-gallery-beige">
          {TYPES.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSelectedType(t.id)}
              className={`px-4 py-2 text-[11px] uppercase tracking-[0.16em] border transition-colors ${
                selectedType === t.id
                  ? 'bg-gallery-charcoal text-gallery-ivory border-gallery-charcoal'
                  : 'border-gallery-sand text-gallery-muted hover:text-gallery-ink'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {loading ? (
          <Loader />
        ) : visible.length === 0 ? (
          <p className="text-sm text-gallery-muted py-12">No entries in this category yet.</p>
        ) : (
          <div className="divide-y divide-gallery-beige border-b border-gallery-beige">
            {visible.map((ex) => (
              <div key={ex._id || ex.title} className="py-8 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline">
                <div className="md:col-span-2 text-xs uppercase tracking-[0.18em] text-gallery-muted">
                  {ex.year || '—'}
                </div>
                <div className="md:col-span-8 space-y-1.5">
                  <h2 className="font-serif text-3xl text-gallery-ink">{ex.title}</h2>
                  <p className="text-xs uppercase tracking-[0.14em] text-gallery-muted">
                    {[ex.venue, ex.location].filter(Boolean).join(' · ')}
                  </p>
                  {ex.description && (
                    <p className="text-sm text-gallery-charcoal/85 pt-2 leading-relaxed">
                      {ex.description}
                    </p>
                  )}
                </div>
                <div className="md:col-span-2 md:text-right">
                  <span className="inline-block px-2.5 py-0.5 text-[10px] uppercase tracking-[0.18em] border border-gallery-sand text-gallery-charcoal">
                    {ex.type}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
