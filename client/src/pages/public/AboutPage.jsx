import { Link } from 'react-router-dom';
import SEOHead from '../../components/common/SEOHead.jsx';
import { useSiteSettings } from '../../context/SiteSettingsContext.jsx';
import { resolveImageUrl } from '../../utils/formatters.js';

export default function AboutPage() {
  const { settings } = useSiteSettings();
  const paragraphs = (settings.bio || settings.shortIntro || '').split('\n\n').filter(Boolean);

  return (
    <>
      <SEOHead title="About the Artist" description="Biography, qualifications, and artistic background of Harpreet Kaur." />

      <div className="max-w-6xl mx-auto px-6 lg:px-10 py-16 lg:py-24">
        <p className="text-[11px] uppercase tracking-[0.24em] text-gallery-muted mb-3">Biography</p>
        <h1 className="font-serif text-5xl sm:text-6xl text-gallery-ink mb-14">About the Artist</h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          <div className="lg:col-span-5">
            <div className="bg-gallery-offwhite border border-gallery-beige aspect-[4/5] p-6 flex items-center justify-center">
              {settings.artistPhoto?.url ? (
                <img
                  src={resolveImageUrl(settings.artistPhoto.url)}
                  alt={settings.artistName}
                  className="max-h-full max-w-full object-contain"
                />
              ) : (
                <div className="text-center space-y-2 p-6">
                  <p className="font-serif text-3xl text-gallery-ink">Harpreet Kaur</p>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-gallery-muted">
                    Upload Artist Portrait in Admin CMS
                  </p>
                </div>
              )}
            </div>
            <p className="text-xs uppercase tracking-[0.18em] text-gallery-muted mt-4">
              {settings.location || 'Yamunanagar, Haryana, India'}
            </p>
          </div>

          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-5 text-base leading-relaxed text-gallery-charcoal/90">
              {paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            {settings.qualifications?.length > 0 && (
              <div className="pt-8 border-t border-gallery-beige">
                <h2 className="font-serif text-3xl text-gallery-ink mb-5">Educational Qualifications</h2>
                <ul className="space-y-4">
                  {settings.qualifications.map((q, i) => (
                    <li key={i} className="flex justify-between gap-4 border-b border-gallery-beige/60 pb-3">
                      <div>
                        <p className="font-medium text-sm text-gallery-ink">{q.degree}</p>
                        {q.institution && <p className="text-xs text-gallery-muted">{q.institution}</p>}
                      </div>
                      <span className="text-xs text-gallery-muted">{q.year}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {settings.experience?.length > 0 && (
              <div className="pt-8 border-t border-gallery-beige">
                <h2 className="font-serif text-3xl text-gallery-ink mb-5">Practice &amp; Experience</h2>
                <div className="space-y-5">
                  {settings.experience.map((exp, i) => (
                    <div key={i} className="space-y-1">
                      <div className="flex justify-between gap-4">
                        <p className="font-medium text-sm text-gallery-ink">{exp.role}</p>
                        <span className="text-xs text-gallery-muted">{exp.period}</span>
                      </div>
                      {exp.organization && <p className="text-xs text-gallery-muted">{exp.organization}</p>}
                      {exp.description && <p className="text-sm text-gallery-charcoal/80">{exp.description}</p>}
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="pt-6 flex flex-wrap gap-4">
              <Link
                to="/statement"
                className="px-7 py-3 bg-gallery-charcoal text-gallery-ivory text-xs uppercase tracking-[0.2em] hover:bg-gallery-ink"
              >
                Read Artist Statement
              </Link>
              <Link
                to="/artworks"
                className="px-7 py-3 border border-gallery-charcoal text-gallery-charcoal text-xs uppercase tracking-[0.2em] hover:bg-gallery-charcoal hover:text-gallery-ivory"
              >
                Explore Portfolio
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
