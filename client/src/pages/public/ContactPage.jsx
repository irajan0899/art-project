import { Instagram, Mail, MapPin, MessageCircle } from 'lucide-react';
import SEOHead from '../../components/common/SEOHead.jsx';
import EnquiryForm from '../../components/forms/EnquiryForm.jsx';
import { useSiteSettings } from '../../context/SiteSettingsContext.jsx';
import { buildWhatsAppUrl } from '../../utils/formatters.js';

export default function ContactPage() {
  const { settings } = useSiteSettings();
  const waUrl = buildWhatsAppUrl(
    settings.contactInfo?.whatsapp,
    'Hello Harpreet, I would like to connect regarding your artwork.'
  );

  return (
    <>
      <SEOHead title="Contact" description="Connect with Harpreet Kaur for artwork, commission, gallery, and exhibition enquiries." />

      <div className="max-w-6xl mx-auto px-6 lg:px-10 py-16">
        <p className="text-[11px] uppercase tracking-[0.24em] text-gallery-muted mb-2">
          Studio Enquiries
        </p>
        <h1 className="font-serif text-5xl text-gallery-ink mb-12">Contact</h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14">
          <div className="lg:col-span-5 space-y-8">
            <p className="text-sm sm:text-base text-gallery-charcoal/85 leading-relaxed">
              For artwork availability, collector acquisitions, gallery or exhibition invitations, and studio visits, please use the form or reach out directly.
            </p>

            <div className="space-y-4 text-sm text-gallery-charcoal">
              {settings.contactInfo?.email && (
                <a
                  href={`mailto:${settings.contactInfo.email}`}
                  className="flex items-center gap-3 hover:opacity-70"
                >
                  <Mail size={16} className="text-gallery-muted" />
                  <span>{settings.contactInfo.email}</span>
                </a>
              )}
              {waUrl && (
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 hover:opacity-70"
                >
                  <MessageCircle size={16} className="text-gallery-muted" />
                  <span>WhatsApp Direct Enquiry</span>
                </a>
              )}
              {settings.contactInfo?.instagram && (
                <a
                  href={settings.contactInfo.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 hover:opacity-70"
                >
                  <Instagram size={16} className="text-gallery-muted" />
                  <span>Instagram Portfolio</span>
                </a>
              )}
              <div className="flex items-center gap-3 text-gallery-muted">
                <MapPin size={16} />
                <span>{settings.location || 'Yamunanagar, Haryana, India'}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-gallery-offwhite border border-gallery-beige p-6 sm:p-10">
            <h2 className="font-serif text-3xl text-gallery-ink mb-6">Send a Message</h2>
            <EnquiryForm type="general" />
          </div>
        </div>
      </div>
    </>
  );
}
