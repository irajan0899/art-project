import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Pencil, Trash2 } from 'lucide-react';
import { api } from '../../services/api.js';
import Loader from '../../components/common/Loader.jsx';
import StatusBadge from '../../components/common/StatusBadge.jsx';
import { formatPrice, getPrimaryImage, resolveImageUrl } from '../../utils/formatters.js';

export default function ArtworksManagerPage() {
  const [artworks, setArtworks] = useState([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    try {
      const res = await api.get('/admin/artworks');
      setArtworks(res.data?.data || []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function handleStatusChange(id, status) {
    await api.patch(`/admin/artworks/${id}`, { status });
    setArtworks((prev) => prev.map((a) => (a._id === id ? { ...a, status } : a)));
  }

  async function handleDelete(id, title) {
    if (!window.confirm(`Delete "${title}" permanently?`)) return;
    await api.delete(`/admin/artworks/${id}`);
    setArtworks((prev) => prev.filter((a) => a._id !== id));
  }

  if (loading) return <Loader />;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-gallery-muted mb-1">Manage</p>
          <h1 className="font-serif text-4xl text-gallery-ink">Artworks</h1>
        </div>
        <Link
          to="/admin/artworks/new"
          className="px-6 py-3 bg-gallery-charcoal text-gallery-ivory text-xs uppercase tracking-[0.18em] hover:bg-gallery-ink text-center"
        >
          + Add New Artwork
        </Link>
      </div>

      <div className="bg-gallery-ivory border border-gallery-beige overflow-x-auto">
        <table className="w-full text-sm text-left min-w-[680px]">
          <thead className="bg-gallery-offwhite border-b border-gallery-beige text-[10px] uppercase tracking-[0.18em] text-gallery-muted">
            <tr>
              <th className="p-4">Artwork</th>
              <th className="p-4">Series</th>
              <th className="p-4">Price</th>
              <th className="p-4">Status</th>
              <th className="p-4">Visibility</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gallery-beige">
            {artworks.map((art) => {
              const img = getPrimaryImage(art);
              return (
                <tr key={art._id} className="hover:bg-gallery-offwhite/50">
                  <td className="p-4 flex items-center gap-3">
                    <div className="w-12 h-14 bg-gallery-offwhite border border-gallery-beige flex items-center justify-center shrink-0 overflow-hidden">
                      {img?.url && (
                        <img
                          src={resolveImageUrl(img.url)}
                          alt={art.title}
                          className="max-w-full max-h-full object-contain"
                        />
                      )}
                    </div>
                    <div>
                      <p className="font-serif text-lg text-gallery-ink">{art.title}</p>
                      <p className="text-xs text-gallery-muted">{art.medium}</p>
                    </div>
                  </td>
                  <td className="p-4 text-gallery-muted">{art.collection?.name || '—'}</td>
                  <td className="p-4">{formatPrice(art.price, art.currency, art.showPrice)}</td>
                  <td className="p-4">
                    <select
                      value={art.status}
                      onChange={(e) => handleStatusChange(art._id, e.target.value)}
                      className="bg-gallery-ivory border border-gallery-sand px-2 py-1 text-xs uppercase tracking-wider"
                    >
                      <option value="upcoming">Upcoming</option>
                      <option value="available">Available</option>
                      <option value="sold">Sold</option>
                    </select>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <StatusBadge status={art.status} />
                      {!art.isPublished && (
                        <span className="text-[10px] uppercase tracking-wider text-gallery-muted">Draft</span>
                      )}
                    </div>
                  </td>
                  <td className="p-4 text-right space-x-2 whitespace-nowrap">
                    <Link
                      to={`/admin/artworks/${art._id}`}
                      className="inline-flex p-2 border border-gallery-sand hover:border-gallery-ink"
                      title="Edit"
                    >
                      <Pencil size={14} />
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleDelete(art._id, art.title)}
                      className="inline-flex p-2 border border-gallery-sand text-[#6F3E37] hover:border-[#6F3E37]"
                      title="Delete"
                    >
                      <Trash2 size={14} />
                    </button>
                  </td>
                </tr>
              );
            })}
            {!artworks.length && (
              <tr>
                <td colSpan={6} className="p-10 text-center text-gallery-muted">
                  No artworks yet. Click “+ Add New Artwork” to upload your first painting.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
