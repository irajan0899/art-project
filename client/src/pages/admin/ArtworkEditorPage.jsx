import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Trash2, Upload } from 'lucide-react';
import { api } from '../../services/api.js';
import Loader from '../../components/common/Loader.jsx';
import { resolveImageUrl } from '../../utils/formatters.js';

const EMPTY_FORM = {
  title: '',
  description: '',
  category: 'original',
  collection: '',
  medium: '',
  dimensions: { width: '', height: '', unit: 'in', label: '' },
  year: new Date().getFullYear(),
  price: '',
  currency: 'INR',
  showPrice: true,
  status: 'available',
  isFeatured: false,
  isPublished: true,
  images: [],
  seo: { metaTitle: '', metaDescription: '' },
};

export default function ArtworkEditorPage() {
  const { id } = useParams();
  const isNew = !id || id === 'new';
  const navigate = useNavigate();

  const [form, setForm] = useState(EMPTY_FORM);
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    api.get('/admin/collections').then((res) => setCollections(res.data?.data || []));
    if (!isNew) {
      api
        .get(`/admin/artworks/${id}`)
        .then((res) => {
          const data = res.data?.data;
          if (data) {
            setForm({
              ...EMPTY_FORM,
              ...data,
              collection: data.collection?._id || data.collection || '',
              dimensions: { ...EMPTY_FORM.dimensions, ...(data.dimensions || {}) },
              seo: { ...EMPTY_FORM.seo, ...(data.seo || {}) },
            });
          }
        })
        .finally(() => setLoading(false));
    }
  }, [id, isNew]);

  async function handleFileUpload(e) {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setUploading(true);
    setMessage('');
    try {
      const fd = new FormData();
      files.forEach((f) => fd.append('images', f));
      const res = await api.post('/admin/uploads', fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      const uploaded = (res.data?.data || []).map((item, idx) => ({
        url: item.url,
        publicId: item.publicId,
        caption: '',
        isPrimary: form.images.length === 0 && idx === 0,
      }));
      setForm((prev) => ({ ...prev, images: [...prev.images, ...uploaded] }));
    } catch (err) {
      setMessage(err.response?.data?.message || 'Image upload failed.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  }

  function setPrimaryImage(index) {
    setForm((prev) => ({
      ...prev,
      images: prev.images.map((img, i) => ({ ...img, isPrimary: i === index })),
    }));
  }

  function removeImage(index) {
    setForm((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setMessage('');
    const payload = {
      ...form,
      price: form.price === '' ? null : Number(form.price),
      year: form.year === '' ? null : Number(form.year),
      dimensions: {
        ...form.dimensions,
        width: form.dimensions.width === '' ? null : Number(form.dimensions.width),
        height: form.dimensions.height === '' ? null : Number(form.dimensions.height),
      },
    };

    try {
      if (isNew) {
        await api.post('/admin/artworks', payload);
      } else {
        await api.patch(`/admin/artworks/${id}`, payload);
      }
      navigate('/admin/artworks');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Could not save artwork.');
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <Loader />;

  const inputClass =
    'w-full bg-gallery-ivory border border-gallery-sand px-3.5 py-2.5 text-sm focus:outline-none focus:border-gallery-charcoal';

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link to="/admin/artworks" className="text-xs uppercase tracking-[0.16em] text-gallery-muted hover:text-gallery-ink">
            ← Back to Artworks
          </Link>
          <h1 className="font-serif text-4xl text-gallery-ink mt-1">
            {isNew ? 'Add New Artwork' : 'Edit Artwork'}
          </h1>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="px-7 py-3 bg-gallery-charcoal text-gallery-ivory text-xs uppercase tracking-[0.2em] hover:bg-gallery-ink disabled:opacity-60"
        >
          {saving ? 'Saving...' : 'Save Artwork'}
        </button>
      </div>

      {message && (
        <div className="p-3 bg-[#F8EFEF] border border-[#B46E66] text-sm text-[#6F3E37]">{message}</div>
      )}

      {/* Images */}
      <section className="bg-gallery-ivory border border-gallery-beige p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-2xl text-gallery-ink">Photographs</h2>
          <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 border border-gallery-charcoal text-xs uppercase tracking-[0.16em] hover:bg-gallery-charcoal hover:text-gallery-ivory transition-colors">
            <Upload size={14} /> {uploading ? 'Uploading...' : 'Upload Images'}
            <input type="file" multiple accept="image/*" className="hidden" onChange={handleFileUpload} />
          </label>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {form.images.map((img, i) => (
            <div key={i} className={`border p-2 bg-gallery-offwhite space-y-2 ${img.isPrimary ? 'border-gallery-ink' : 'border-gallery-beige'}`}>
              <div className="aspect-square flex items-center justify-center overflow-hidden">
                <img src={resolveImageUrl(img.url)} alt="" className="max-h-full max-w-full object-contain" />
              </div>
              <div className="flex items-center justify-between text-[10px] uppercase tracking-wider">
                <button type="button" onClick={() => setPrimaryImage(i)} className="underline">
                  {img.isPrimary ? 'Primary' : 'Set Primary'}
                </button>
                <button type="button" onClick={() => removeImage(i)} className="text-[#6F3E37]">
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Details */}
      <section className="bg-gallery-ivory border border-gallery-beige p-6 space-y-5">
        <h2 className="font-serif text-2xl text-gallery-ink">Artwork Details</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-[11px] uppercase tracking-[0.16em] text-gallery-muted mb-1">Title *</label>
            <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className={inputClass} />
          </div>
          <div>
            <label className="block text-[11px] uppercase tracking-[0.16em] text-gallery-muted mb-1">Collection / Series</label>
            <select value={form.collection} onChange={(e) => setForm({ ...form, collection: e.target.value })} className={inputClass}>
              <option value="">None</option>
              {collections.map((c) => (
                <option key={c._id} value={c._id}>{c.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-[11px] uppercase tracking-[0.16em] text-gallery-muted mb-1">Medium</label>
            <input value={form.medium} onChange={(e) => setForm({ ...form, medium: e.target.value })} placeholder="Acrylic on Canvas" className={inputClass} />
          </div>
          <div>
            <label className="block text-[11px] uppercase tracking-[0.16em] text-gallery-muted mb-1">Dimensions Label</label>
            <input
              value={form.dimensions.label}
              onChange={(e) => setForm({ ...form, dimensions: { ...form.dimensions, label: e.target.value } })}
              placeholder="36 × 48 in"
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-[11px] uppercase tracking-[0.16em] text-gallery-muted mb-1">Category</label>
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className={inputClass}>
              <option value="original">Original Artwork</option>
              <option value="custom">Custom Artwork</option>
              <option value="commission">Art Commission</option>
            </select>
          </div>
          <div>
            <label className="block text-[11px] uppercase tracking-[0.16em] text-gallery-muted mb-1">Availability Status</label>
            <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className={inputClass}>
              <option value="upcoming">Upcoming</option>
              <option value="available">Available</option>
              <option value="sold">Sold</option>
            </select>
          </div>
          <div>
            <label className="block text-[11px] uppercase tracking-[0.16em] text-gallery-muted mb-1">Price</label>
            <input type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className={inputClass} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] uppercase tracking-[0.16em] text-gallery-muted mb-1">Currency</label>
              <select value={form.currency} onChange={(e) => setForm({ ...form, currency: e.target.value })} className={inputClass}>
                <option value="INR">INR</option>
                <option value="USD">USD</option>
                <option value="GBP">GBP</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-[0.16em] text-gallery-muted mb-1">Year</label>
              <input type="number" value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })} className={inputClass} />
            </div>
          </div>
        </div>

        <div>
          <label className="block text-[11px] uppercase tracking-[0.16em] text-gallery-muted mb-1">Description / Concept</label>
          <textarea rows={4} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className={inputClass} />
        </div>

        <div className="flex flex-wrap gap-6 text-sm pt-2">
          <label className="inline-flex items-center gap-2">
            <input type="checkbox" checked={form.isPublished} onChange={(e) => setForm({ ...form, isPublished: e.target.checked })} />
            Published (visible on website)
          </label>
          <label className="inline-flex items-center gap-2">
            <input type="checkbox" checked={form.isFeatured} onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })} />
            Feature on Homepage
          </label>
          <label className="inline-flex items-center gap-2">
            <input type="checkbox" checked={form.showPrice} onChange={(e) => setForm({ ...form, showPrice: e.target.checked })} />
            Show Price Publicly
          </label>
        </div>
      </section>

      {/* SEO */}
      <section className="bg-gallery-ivory border border-gallery-beige p-6 space-y-4">
        <h2 className="font-serif text-2xl text-gallery-ink">SEO Settings</h2>
        <input
          placeholder="Meta Title"
          value={form.seo.metaTitle}
          onChange={(e) => setForm({ ...form, seo: { ...form.seo, metaTitle: e.target.value } })}
          className={inputClass}
        />
        <textarea
          rows={2}
          placeholder="Meta Description"
          value={form.seo.metaDescription}
          onChange={(e) => setForm({ ...form, seo: { ...form.seo, metaDescription: e.target.value } })}
          className={inputClass}
        />
      </section>
    </form>
  );
}
