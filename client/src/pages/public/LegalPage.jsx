import SEOHead from '../../components/common/SEOHead.jsx';
import { useSiteSettings } from '../../context/SiteSettingsContext.jsx';

export default function LegalPage({ type }) {
  const { settings } = useSiteSettings();
  const isPrivacy = type === 'privacy';
  const title = isPrivacy ? 'Privacy Policy' : 'Terms of Use';
  const body = isPrivacy ? settings.privacyPolicy : settings.termsOfUse;

  return (
    <>
      <SEOHead title={title} />
      <article className="max-w-3xl mx-auto px-6 lg:px-10 py-20">
        <h1 className="font-serif text-5xl text-gallery-ink mb-8">{title}</h1>
        <p className="text-base leading-relaxed text-gallery-charcoal/90 whitespace-pre-line">
          {body || 'Content can be updated anytime from the Admin Dashboard under Site Content.'}
        </p>
      </article>
    </>
  );
}
