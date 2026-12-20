import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../services/api.js';
import Loader from '../../components/common/Loader.jsx';

export default function DashboardOverviewPage() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/admin/stats')
      .then((res) => setStats(res.data?.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader label="Loading dashboard..." />;

  const cards = [
    { label: 'Total Artworks', value: stats?.totalArtworks ?? 0, to: '/admin/artworks' },
    { label: 'Available', value: stats?.availableCount ?? 0, to: '/admin/artworks' },
    { label: 'Sold', value: stats?.soldCount ?? 0, to: '/admin/artworks' },
    { label: 'Upcoming', value: stats?.upcomingCount ?? 0, to: '/admin/artworks' },
    { label: 'Collections', value: stats?.collectionsCount ?? 0, to: '/admin/collections' },
    { label: 'New Enquiries', value: stats?.newEnquiriesCount ?? 0, to: '/admin/enquiries' },
  ];

  return (
    <div className="space-y-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-gallery-muted mb-1">Dashboard</p>
          <h1 className="font-serif text-4xl text-gallery-ink">Studio Overview</h1>
        </div>
        <Link
          to="/admin/artworks/new"
          className="px-6 py-3 bg-gallery-charcoal text-gallery-ivory text-xs uppercase tracking-[0.18em] hover:bg-gallery-ink text-center"
        >
          + Add Artwork
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {cards.map((c) => (
          <Link
            key={c.label}
            to={c.to}
            className="bg-gallery-ivory border border-gallery-beige p-6 hover:border-gallery-sand transition-colors"
          >
            <p className="text-[11px] uppercase tracking-[0.16em] text-gallery-muted">{c.label}</p>
            <p className="font-serif text-4xl text-gallery-ink mt-2">{c.value}</p>
          </Link>
        ))}
      </div>

      <section className="bg-gallery-ivory border border-gallery-beige p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-serif text-2xl text-gallery-ink">Recent Enquiries</h2>
          <Link to="/admin/enquiries" className="text-xs uppercase tracking-[0.16em] text-gallery-muted hover:text-gallery-ink">
            View all
          </Link>
        </div>

        {!stats?.recentEnquiries?.length ? (
          <p className="text-sm text-gallery-muted py-4">No enquiries received yet.</p>
        ) : (
          <div className="divide-y divide-gallery-beige">
            {stats.recentEnquiries.map((eq) => (
              <div key={eq._id} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm">
                <div>
                  <span className="font-medium text-gallery-ink">{eq.name}</span>{' '}
                  <span className="text-gallery-muted">({eq.type})</span>
                  {eq.artwork?.title && <span className="text-gallery-muted"> · {eq.artwork.title}</span>}
                </div>
                <span className="text-[10px] uppercase tracking-[0.18em] px-2 py-0.5 border border-gallery-sand">
                  {eq.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
