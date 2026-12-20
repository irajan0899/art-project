import { useEffect, useState } from 'react';
import { api } from '../../services/api.js';
import { useSiteSettings } from '../../context/SiteSettingsContext.jsx';

export default function ContentEditorPage() {
  const { settings, refreshSettings } = useSiteSettings();
  const [form, setForm] = useState(settings);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    setForm(settings);
  }, [settings]);

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setNotice('');
    try {
      await api.patch('/admin/content', {
        artistName: form.artistName,
        tagline: form.tagline,
        location: form.location,
        shortIntro: form.shortIntro,
        bio: form.bio,
        artistStatement: form.artistStatement,
        contactInfo: form.contactInfo,
        privacyPolicy: form.privacyPolicy,
        termsOfUse: form.termsOfUse,
      });
      await refreshSettings();
      setNotice('Site content saved successfully.');
    } catch (err) {
      setNotice(err.response?.data?.message || 'Could not save changes.');
    } finally {
      setSaving(false);
    }
  }

  const inputClass =
    'w-full bg-gallery-ivory border border-gallery-sand px-3.5 py-2.5 text-sm focus:outline-none focus:border-gallery-charcoal';

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-gallery-muted mb-1">CMS</p>
          <h1 className="font-serif text-4xl text-gallery-ink">Site Content &amp; Contact</h1>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="px-7 py-3 bg-gallery-charcoal text-gallery-ivory text-xs uppercase tracking-[0.2em]"
        >
          {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </div>

      {notice && (
        <div className="p-3 bg-gallery-ivory border border-gallery-charcoal text-sm">{notice}</div>
      )}

      <section className="bg-gallery-ivory border border-gallery-beige p-6 space-y-4">
        <h2 className="font-serif text-2xl text-gallery-ink">Identity</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input placeholder="Artist Name" value={form.artistName || ''} onChange={(e) => setForm({ ...form, artistName: e.target.value })} className={inputClass} />
          <input placeholder="Location" value={form.location || ''} onChange={(e) => setForm({ ...form, location: e.target.value })} className={inputClass} />
          <input placeholder="Tagline" value={form.tagline || ''} onChange={(e) => setForm({ ...form, tagline: e.target.value })} className={`${inputClass} md:col-span-2`} />
        </div>
        <textarea rows={3} placeholder="Homepage Short Intro" value={form.shortIntro || ''} onChange={(e) => setForm({ ...form, shortIntro: e.target.value })} className={inputClass} />
        <textarea rows={5} placeholder="Full Biography" value={form.bio || ''} onChange={(e) => setForm({ ...form, bio: e.target.value })} className={inputClass} />
        <textarea rows={5} placeholder="Artist Statement" value={form.artistStatement || ''} onChange={(e) => setForm({ ...form, artistStatement: e.target.value })} className={inputClass} />
      </section>

      <section className="bg-gallery-ivory border border-gallery-beige p-6 space-y-4">
        <h2 className="font-serif text-2xl text-gallery-ink">Contact Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            placeholder="Email"
            value={form.contactInfo?.email || ''}
            onChange={(e) => setForm({ ...form, contactInfo: { ...form.contactInfo, email: e.target.value } })}
            className={inputClass}
          />
          <input
            placeholder="WhatsApp Number (digits with country code, e.g. 919876543210)"
            value={form.contactInfo?.whatsapp || ''}
            onChange={(e) => setForm({ ...form, contactInfo: { ...form.contactInfo, whatsapp: e.target.value } })}
            className={inputClass}
          />
          <input
            placeholder="Instagram URL"
            value={form.contactInfo?.instagram || ''}
            onChange={(e) => setForm({ ...form, contactInfo: { ...form.contactInfo, instagram: e.target.value } })}
            className={inputClass}
          />
          <input
            placeholder="Display Phone"
            value={form.contactInfo?.phone || ''}
            onChange={(e) => setForm({ ...form, contactInfo: { ...form.contactInfo, phone: e.target.value } })}
            className={inputClass}
          />
        </div>
      </section>
    </form>
  );
}
