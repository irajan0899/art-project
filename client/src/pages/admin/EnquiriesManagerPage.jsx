import { useEffect, useState } from 'react';
import { api } from '../../services/api.js';
import Loader from '../../components/common/Loader.jsx';

export default function EnquiriesManagerPage() {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    try {
      const res = await api.get('/admin/enquiries');
      setEnquiries(res.data?.data || []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function updateStatus(id, status) {
    await api.patch(`/admin/enquiries/${id}`, { status });
    setEnquiries((prev) => prev.map((eq) => (eq._id === id ? { ...eq, status } : eq)));
  }

  if (loading) return <Loader />;

  return (
    <div className="space-y-6">
      <div>
        <p className="text-[11px] uppercase tracking-[0.2em] text-gallery-muted mb-1">Inbox</p>
        <h1 className="font-serif text-4xl text-gallery-ink">Enquiries &amp; Commissions</h1>
      </div>

      <div className="space-y-4">
        {enquiries.map((eq) => (
          <div key={eq._id} className="bg-gallery-ivory border border-gallery-beige p-5 space-y-3">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.18em] text-gallery-muted">
                  {eq.type} {eq.artwork?.title ? `· ${eq.artwork.title}` : ''}
                </p>
                <h2 className="font-serif text-2xl text-gallery-ink">{eq.name}</h2>
                <p className="text-xs text-gallery-muted">
                  {eq.email} {eq.phone ? `· ${eq.phone}` : ''}
                </p>
              </div>
              <select
                value={eq.status}
                onChange={(e) => updateStatus(eq._id, e.target.value)}
                className="bg-gallery-ivory border border-gallery-sand px-3 py-1.5 text-xs uppercase tracking-wider"
              >
                <option value="new">New</option>
                <option value="replied">Replied</option>
                <option value="accepted">Accepted</option>
                <option value="declined">Declined</option>
                <option value="archived">Archived</option>
              </select>
            </div>
            {(eq.dimensionsRequest || eq.budget) && (
              <p className="text-xs text-gallery-charcoal">
                {eq.dimensionsRequest ? `Size: ${eq.dimensionsRequest}` : ''}{' '}
                {eq.budget ? `· Budget: ${eq.budget}` : ''}
              </p>
            )}
            <p className="text-sm text-gallery-charcoal/90 whitespace-pre-line">{eq.message}</p>
          </div>
        ))}
        {!enquiries.length && (
          <p className="text-sm text-gallery-muted py-10 text-center border border-dashed border-gallery-sand">
            No enquiries received yet.
          </p>
        )}
      </div>
    </div>
  );
}
