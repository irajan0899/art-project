import { Link } from 'react-router-dom';
import SEOHead from '../../components/common/SEOHead.jsx';
import { useSiteSettings } from '../../context/SiteSettingsContext.jsx';

export default function ArtistStatementPage() {
  const { settings } = useSiteSettings();
  const paragraphs = (settings.artistStatement || settings.shortIntro || '').split('\n\n').filter(Boolean);

  return (
    <>
      <SEOHead title="Artist Statement" description="Artistic philosophy, themes, and inspirations behind Harpreet Kaur's practice." />

      <article className="max-w-3xl mx-auto px-6 lg:px-10 py-20 lg:py-28">
        <p className="text-[11px] uppercase tracking-[0.24em] text-gallery-muted mb-3">
          Artistic Philosophy
        </p>
        <h1 className="font-serif text-5xl sm:text-6xl text-gallery-ink mb-12">
          Artist Statement
        </h1>

        <blockquote className="font-serif italic text-2xl sm:text-3xl text-gallery-charcoal leading-snug border-l-2 border-gallery-sand pl-6 mb-12">
          “Exploring the quiet relationship between body, soul, and inner consciousness.”
        </blockquote>

        <div className="space-y-6 text-base sm:text-lg leading-relaxed text-gallery-charcoal/90">
          {paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        <div className="mt-16 pt-10 border-t border-gallery-beige grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs uppercase tracking-[0.16em] text-gallery-muted">
          <div>
            <p className="text-gallery-ink font-medium mb-1">Mediums</p>
            <p>Acrylics &amp; Watercolours</p>
          </div>
          <div>
            <p className="text-gallery-ink font-medium mb-1">Themes</p>
            <p>Spirituality, Stillness, Contemplation</p>
          </div>
          <div>
            <p className="text-gallery-ink font-medium mb-1">Influence</p>
            <p>Sikh Philosophy &amp; Gurbani</p>
          </div>
        </div>

        <div className="mt-12">
          <Link
            to="/collections"
            className="text-xs uppercase tracking-[0.2em] text-gallery-charcoal border-b border-gallery-charcoal pb-1 hover:opacity-70"
          >
            Explore Art Series &amp; Collections
          </Link>
        </div>
      </article>
    </>
  );
}
