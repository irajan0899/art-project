import { useEffect, useState } from 'react';
import { Trash2 } from 'lucide-react';
import { api } from '../../services/api.js';
import Loader from '../../components/common/Loader.jsx';

export default function ExhibitionsManagerPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    title: '',
    type: 'group',
    venue: '',
    location: '',
    year: new Date().getFullYear(),
    description: '',
  });

  async function load() {
    setLoading(true);
    try {
      const res = await api.get('/admin/exhibitions');
      setItems(res.data?.data || []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function handleCreate(e) {
    e.preventDefault();
    await api.post('/admin/exhibitions', { ...form, year: Number(form.year) || null });
    setForm({ title: '', type: 'group', venue: '', location: '', year: new Date().getFullYear(), description: '' });
    load();
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this exhibition entry?')) return;
    await api.delete(`/admin/exhibitions/${id}`);
    setItems((prev) => prev.filter((x) => x._id !== id));
  }

  if (loading) return <Loader />;

  const inputClass =
    'w-full bg-gallery-ivory border border-gallery-sand px-3.5 py-2.5 text-sm focus:outline-none focus:border-gallery-charcoal';

  return (
    <div className="space-y-8">
      <div>
        <p className="text-[11px] uppercase tracking-[0.2em] text-gallery-muted mb-1">Manage</p>
        <h1 className="font-serif text-4xl text-gallery-ink">Exhibitions &amp; Awards</h1>
      </div>

      <form onSubmit={handleCreate} className="bg-gallery-ivory border border-gallery-beige p-6 space-y-4">
        <h2 className="font-serif text-2xl text-gallery-ink">Add Entry</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input required placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className={inputClass} />
          <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className={inputClass}>
            <option value="solo">Solo Exhibition</option>
            <option value="group">Group Exhibition</option>
            <option value="juried">Juried Selection</option>
            <option value="award">Award / Recognition</option>
          </select>
          <input placeholder="Venue" value={form.venue} onChange={(e) => setForm({ ...form, venue: e.target.value })} className={inputClass} />
          <input placeholder="Location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className={inputClass} />
          <input type="number" placeholder="Year" value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })} className={inputClass} />
        </div>
        <textarea rows={2} placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className={inputClass} />
        <button type="submit" className="px-6 py-2.5 bg-gallery-charcoal text-gallery-ivory text-xs uppercase tracking-[0.18em]">
          + Add Entry
        </button>
      </form>

      <div className="bg-gallery-ivory border border-gallery-beige divide-y divide-gallery-beige">
        {items.map((ex) => (
          <div key={ex._id} className="p-5 flex items-start justify-between gap-4">
            <div>
              <p className="text-[10px] uppercase tracking-[0.18em] text-gallery-muted">{ex.year} · {ex.type}</p>
              <h3 className="font-serif text-2xl text-gallery-ink">{ex.title}</h3>
              <p className="text-xs text-gallery-muted">{[ex.venue, ex.location].filter(Boolean).join(' · ')}</p>
            </div>
            <button type="button" onClick={() => handleDelete(ex._id)} className="p-2 border border-gallery-sand text-[#6F3E37]">
              <Trash2 size={14} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
