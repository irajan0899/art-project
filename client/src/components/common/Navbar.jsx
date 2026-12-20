import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useSiteSettings } from '../../context/SiteSettingsContext.jsx';

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/artworks', label: 'Artworks' },
  { to: '/collections', label: 'Collections' },
  { to: '/about', label: 'About' },
  { to: '/statement', label: 'Statement' },
  { to: '/exhibitions', label: 'Exhibitions' },
  { to: '/commissions', label: 'Commissions' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { settings } = useSiteSettings();

  return (
    <header className="sticky top-0 z-40 bg-gallery-ivory/95 backdrop-blur border-b border-gallery-beige">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="font-serif text-2xl md:text-[26px] tracking-[0.04em] text-gallery-ink whitespace-nowrap"
        >
          {settings.artistName || 'Harpreet Kaur'}
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `text-[11px] uppercase tracking-[0.18em] transition-colors ${
                  isActive
                    ? 'text-gallery-ink font-medium border-b border-gallery-ink pb-0.5'
                    : 'text-gallery-muted hover:text-gallery-ink'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          className="lg:hidden p-2 text-gallery-charcoal hover:text-gallery-ink"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <nav
          className="lg:hidden border-t border-gallery-beige bg-gallery-ivory px-6 py-5 space-y-4"
          aria-label="Mobile navigation"
        >
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `block text-xs uppercase tracking-[0.2em] py-1 ${
                  isActive ? 'text-gallery-ink font-medium' : 'text-gallery-muted'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <div className="pt-3 border-t border-gallery-beige flex flex-col gap-2 text-xs uppercase tracking-[0.18em]">
            <Link to="/artworks/available" onClick={() => setOpen(false)} className="text-gallery-muted hover:text-gallery-ink">
              Available Works
            </Link>
            <Link to="/artworks/sold" onClick={() => setOpen(false)} className="text-gallery-muted hover:text-gallery-ink">
              Sold Archive
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
