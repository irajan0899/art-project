import { useState } from 'react';
import { api } from '../../services/api.js';

export default function EnquiryForm({
  type = 'general',
  artworkId = null,
  artworkTitle = '',
  showCommissionFields = false,
  onSuccess,
}) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    budget: '',
    dimensionsRequest: '',
    message: artworkTitle
      ? `I would like to enquire about "${artworkTitle}".`
      : '',
    website: '', // honeypot
  });
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const inputClass =
    'w-full bg-gallery-ivory border border-gallery-sand px-4 py-3 text-sm text-gallery-charcoal focus:outline-none focus:border-gallery-charcoal';

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setFeedback(null);

    try {
      const res = await api.post('/enquiries', {
        ...form,
        type,
        artwork: artworkId || undefined,
      });
      setFeedback({
        kind: 'success',
        text: res.data?.message || 'Thank you for your enquiry. I will respond personally soon.',
      });
      setForm({
        name: '',
        email: '',
        phone: '',
        budget: '',
        dimensionsRequest: '',
        message: '',
        website: '',
      });
      if (onSuccess) onSuccess();
    } catch (err) {
      setFeedback({
        kind: 'error',
        text:
          err.response?.data?.message ||
          'Could not submit right now. Please connect the backend server or reach out via WhatsApp / Email.',
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Hidden honeypot for spam bots */}
      <input
        type="text"
        name="website"
        value={form.website}
        onChange={(e) => setForm({ ...form, website: e.target.value })}
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-[11px] uppercase tracking-[0.16em] text-gallery-muted mb-1.5">
            Full Name *
          </label>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className={inputClass}
            placeholder="Your name"
          />
        </div>
        <div>
          <label className="block text-[11px] uppercase tracking-[0.16em] text-gallery-muted mb-1.5">
            Email Address *
          </label>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className={inputClass}
            placeholder="you@example.com"
          />
        </div>
      </div>

      <div className={`grid grid-cols-1 ${showCommissionFields ? 'sm:grid-cols-3' : ''} gap-4`}>
        <div>
          <label className="block text-[11px] uppercase tracking-[0.16em] text-gallery-muted mb-1.5">
            Phone / WhatsApp
          </label>
          <input
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className={inputClass}
            placeholder="+91 ..."
          />
        </div>

        {showCommissionFields && (
          <>
            <div>
              <label className="block text-[11px] uppercase tracking-[0.16em] text-gallery-muted mb-1.5">
                Preferred Size
              </label>
              <input
                type="text"
                value={form.dimensionsRequest}
                onChange={(e) => setForm({ ...form, dimensionsRequest: e.target.value })}
                className={inputClass}
                placeholder="e.g. 24 × 36 in"
              />
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-[0.16em] text-gallery-muted mb-1.5">
                Approximate Budget
              </label>
              <input
                type="text"
                value={form.budget}
                onChange={(e) => setForm({ ...form, budget: e.target.value })}
                className={inputClass}
                placeholder="e.g. ₹40,000 – ₹70,000"
              />
            </div>
          </>
        )}
      </div>

      <div>
        <label className="block text-[11px] uppercase tracking-[0.16em] text-gallery-muted mb-1.5">
          Message *
        </label>
        <textarea
          required
          rows={5}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className={inputClass}
          placeholder={
            showCommissionFields
              ? 'Share your vision, mood, colour palette, and space details...'
              : 'Tell me about your enquiry...'
          }
        />
      </div>

      {feedback && (
        <div
          className={`p-3.5 text-sm border ${
            feedback.kind === 'success'
              ? 'bg-gallery-offwhite border-gallery-charcoal text-gallery-ink'
              : 'bg-[#F8EFEF] border-[#B46E66] text-[#6F3E37]'
          }`}
        >
          {feedback.text}
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full sm:w-auto px-8 py-3.5 bg-gallery-charcoal text-gallery-ivory text-xs uppercase tracking-[0.2em] hover:bg-gallery-ink transition-colors disabled:opacity-60"
      >
        {submitting ? 'Sending...' : showCommissionFields ? 'Submit Commission Request' : 'Send Enquiry'}
      </button>
    </form>
  );
}
