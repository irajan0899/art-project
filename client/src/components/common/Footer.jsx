import { Link } from 'react-router-dom';
import { Instagram, Mail, MessageCircle } from 'lucide-react';
import { useSiteSettings } from '../../context/SiteSettingsContext.jsx';
import { buildWhatsAppUrl } from '../../utils/formatters.js';

export default function Footer() {
  const { settings } = useSiteSettings();
  const waUrl = buildWhatsAppUrl(
    settings.contactInfo?.whatsapp,
    'Hello Harpreet, I would like to enquire about your artworks.'
  );

  return (
    <footer className="bg-gallery-offwhite border-t border-gallery-beige mt-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <h3 className="font-serif text-2xl text-gallery-ink mb-2">
            {settings.artistName || 'Harpreet Kaur'}
          </h3>
          <p className="text-xs uppercase tracking-[0.18em] text-gallery-muted mb-4">
            {settings.tagline || 'Visual Artist | Fine Artist | Art Educator'}
          </p>
          <p className="text-sm text-gallery-muted leading-relaxed max-w-xs">
            {settings.location || 'Yamunanagar, Haryana, India'}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-6 text-xs uppercase tracking-[0.16em]">
          <div className="space-y-3">
            <p className="text-gallery-ink font-medium mb-3">Explore</p>
            <Link to="/artworks" className="block text-gallery-muted hover:text-gallery-ink">Portfolio</Link>
            <Link to="/artworks/available" className="block text-gallery-muted hover:text-gallery-ink">Available</Link>
            <Link to="/artworks/sold" className="block text-gallery-muted hover:text-gallery-ink">Sold Archive</Link>
            <Link to="/collections" className="block text-gallery-muted hover:text-gallery-ink">Collections</Link>
          </div>
          <div className="space-y-3">
            <p className="text-gallery-ink font-medium mb-3">Practice</p>
            <Link to="/about" className="block text-gallery-muted hover:text-gallery-ink">About</Link>
            <Link to="/statement" className="block text-gallery-muted hover:text-gallery-ink">Statement</Link>
            <Link to="/exhibitions" className="block text-gallery-muted hover:text-gallery-ink">Exhibitions</Link>
            <Link to="/commissions" className="block text-gallery-muted hover:text-gallery-ink">Commissions</Link>
          </div>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-gallery-ink font-medium mb-4">
            Connect
          </p>
          <div className="flex flex-col gap-3 text-sm text-gallery-muted">
            {settings.contactInfo?.email && (
              <a
                href={`mailto:${settings.contactInfo.email}`}
                className="inline-flex items-center gap-2 hover:text-gallery-ink transition-colors"
              >
                <Mail size={15} /> {settings.contactInfo.email}
              </a>
            )}
            {waUrl && (
              <a
                href={waUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 hover:text-gallery-ink transition-colors"
              >
                <MessageCircle size={15} /> WhatsApp Enquiry
              </a>
            )}
            {settings.contactInfo?.instagram && (
              <a
                href={settings.contactInfo.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 hover:text-gallery-ink transition-colors"
              >
                <Instagram size={15} /> Instagram
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="border-t border-gallery-beige">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] uppercase tracking-[0.15em] text-gallery-muted">
          <p>© {new Date().getFullYear()} {settings.artistName || 'Harpreet Kaur'}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-gallery-ink">Privacy Policy</Link>
            <Link to="/terms-of-use" className="hover:text-gallery-ink">Terms of Use</Link>
            <Link to="/admin/login" className="hover:text-gallery-ink">Artist Admin</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
