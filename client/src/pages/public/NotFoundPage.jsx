import { Link } from 'react-router-dom';
import SEOHead from '../../components/common/SEOHead.jsx';

export default function NotFoundPage() {
  return (
    <>
      <SEOHead title="Page Not Found" />
      <div className="max-w-2xl mx-auto px-6 py-28 text-center">
        <p className="text-xs uppercase tracking-[0.24em] text-gallery-muted mb-3">404</p>
        <h1 className="font-serif text-5xl text-gallery-ink mb-5">Page Not Found</h1>
        <p className="text-sm text-gallery-muted mb-8">
          The page you are looking for has been moved or does not exist.
        </p>
        <Link
          to="/"
          className="px-7 py-3 bg-gallery-charcoal text-gallery-ivory text-xs uppercase tracking-[0.2em] hover:bg-gallery-ink"
        >
          Return Home
        </Link>
      </div>
    </>
  );
}
