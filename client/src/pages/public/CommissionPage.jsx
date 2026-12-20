import SEOHead from '../../components/common/SEOHead.jsx';
import EnquiryForm from '../../components/forms/EnquiryForm.jsx';

export default function CommissionPage() {
  return (
    <>
      <SEOHead title="Art Commissions" description="Request a custom or commissioned painting from Harpreet Kaur." />

      <div className="max-w-4xl mx-auto px-6 lg:px-10 py-16">
        <p className="text-[11px] uppercase tracking-[0.24em] text-gallery-muted mb-2">
          Bespoke Works
        </p>
        <h1 className="font-serif text-5xl text-gallery-ink mb-5">Art Commissions</h1>
        <p className="text-base text-gallery-charcoal/85 leading-relaxed mb-8">
          I accept a limited number of custom and commissioned artworks each year. Please share your concept, preferred dimensions, and timeline below. Every request is reviewed personally, and I retain the right to accept or decline commissions depending on whether the concept aligns with my artistic practice.
        </p>

        <div className="bg-gallery-offwhite border border-gallery-beige p-6 sm:p-10">
          <EnquiryForm type="commission" showCommissionFields />
        </div>
      </div>
    </>
  );
}
