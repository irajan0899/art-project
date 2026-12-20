import { useEffect, useState } from 'react';
import { Trash2 } from 'lucide-react';
import { api } from '../../services/api.js';
import Loader from '../../components/common/Loader.jsx';

export default function CollectionsManagerPage() {
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ name: '', concept: '', displayOrder: 0, isFeatured: true });

  async function load() {
    setLoading(true);
    try {
      const res = await api.get('/admin/collections');
      setCollections(res.data?.data || []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function handleCreate(e) {
    e.preventDefault();
    await api.post('/admin/collections', form);
    setForm({ name: '', concept: '', displayOrder: 0, isFeatured: true });
    load();
  }

  async function handleDelete(id, name) {
    if (!window.confirm(`Delete collection "${name}"? Artworks will be kept.`)) return;
    await api.delete(`/admin/collections/${id}`);
    setCollections((prev) => prev.filter((c) => c._id !== id));
  }

  if (loading) return <Loader />;

  const inputClass =
    'w-full bg-gallery-ivory border border-gallery-sand px-3.5 py-2.5 text-sm focus:outline-none focus:border-gallery-charcoal';

  return (
    <div className="space-y-8">
      <div>
        <p className="text-[11px] uppercase tracking-[0.2em] text-gallery-muted mb-1">Manage</p>
        <h1 className="font-serif text-4xl text-gallery-ink">Art Series / Collections</h1>
      </div>

      <form onSubmit={handleCreate} className="bg-gallery-ivory border border-gallery-beige p-6 space-y-4">
        <h2 className="font-serif text-2xl text-gallery-ink">Create New Series</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <input
            required
            placeholder="Series name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className={`${inputClass} sm:col-span-2`}
          />
          <input
            type="number"
            placeholder="Display order"
            value={form.displayOrder}
            onChange={(e) => setForm({ ...form, displayOrder: Number(e.target.value) })}
            className={inputClass}
          />
        </div>
        <textarea
          rows={2}
          placeholder="Series concept and introduction"
          value={form.concept}
          onChange={(e) => setForm({ ...form, concept: e.target.value })}
          className={inputClass}
        />
        <button type="submit" className="px-6 py-2.5 bg-gallery-charcoal text-gallery-ivory text-xs uppercase tracking-[0.18em]">
          + Add Collection
        </button>
      </form>

      <div className="bg-gallery-ivory border border-gallery-beige divide-y divide-gallery-beige">
        {collections.map((c) => (
          <div key={c._id} className="p-5 flex items-start justify-between gap-4">
            <div>
              <h3 className="font-serif text-2xl text-gallery-ink">{c.name}</h3>
              <p className="text-sm text-gallery-muted mt-1">{c.concept}</p>
            </div>
            <button
              type="button"
              onClick={() => handleDelete(c._id, c.name)}
              className="p-2 border border-gallery-sand text-[#6F3E37]"
              title="Delete"
            >
              <Trash2 size={14} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
