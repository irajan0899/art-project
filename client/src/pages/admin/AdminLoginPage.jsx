import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import SEOHead from '../../components/common/SEOHead.jsx';
import { useAuth } from '../../context/AuthContext.jsx';

export default function AdminLoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/admin');
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to sign in. Check credentials and server status.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <SEOHead title="Admin Sign In" />
      <main className="min-h-screen bg-gallery-ivory flex items-center justify-center px-6">
        <div className="w-full max-w-md bg-gallery-offwhite border border-gallery-beige p-8 sm:p-10">
          <p className="text-[10px] uppercase tracking-[0.24em] text-gallery-muted mb-2">
            Harpreet Kaur — CMS
          </p>
          <h1 className="font-serif text-4xl text-gallery-ink mb-6">Artist Sign In</h1>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[11px] uppercase tracking-[0.16em] text-gallery-muted mb-1.5">
                Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-gallery-ivory border border-gallery-sand px-4 py-3 text-sm focus:outline-none focus:border-gallery-charcoal"
              />
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-[0.16em] text-gallery-muted mb-1.5">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-gallery-ivory border border-gallery-sand px-4 py-3 text-sm focus:outline-none focus:border-gallery-charcoal"
              />
            </div>

            {error && (
              <p className="text-sm text-[#6F3E37] bg-[#F8EFEF] border border-[#B46E66] p-3">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-gallery-charcoal text-gallery-ivory text-xs uppercase tracking-[0.2em] hover:bg-gallery-ink disabled:opacity-60"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <Link
            to="/"
            className="block mt-6 text-center text-xs uppercase tracking-[0.16em] text-gallery-muted hover:text-gallery-ink"
          >
            ← Back to Gallery
          </Link>
        </div>
      </main>
    </>
  );
}
