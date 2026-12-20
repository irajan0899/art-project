import { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  Award,
  ExternalLink,
  FileText,
  FolderKanban,
  Image,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  X,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext.jsx';

const ADMIN_LINKS = [
  { to: '/admin', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/admin/artworks', label: 'Artworks', icon: Image },
  { to: '/admin/collections', label: 'Collections', icon: FolderKanban },
  { to: '/admin/exhibitions', label: 'Exhibitions', icon: Award },
  { to: '/admin/enquiries', label: 'Enquiries', icon: Mail },
  { to: '/admin/content', label: 'Site Content', icon: FileText },
];

export default function AdminLayout() {
  const { logout, user } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  async function handleLogout() {
    await logout();
    navigate('/admin/login');
  }

  return (
    <div className="min-h-screen bg-gallery-offwhite flex">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-gallery-ink/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-40 w-64 bg-gallery-ink text-gallery-ivory flex flex-col transition-transform lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-6 border-b border-gallery-ivory/10 flex items-center justify-between">
          <div>
            <p className="font-serif text-xl tracking-wide">Harpreet Kaur</p>
            <p className="text-[10px] uppercase tracking-[0.2em] text-gallery-ivory/50">
              Artist CMS
            </p>
          </div>
          <button
            type="button"
            className="lg:hidden text-gallery-ivory/70"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={18} />
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {ADMIN_LINKS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-2.5 text-xs uppercase tracking-[0.14em] transition-colors ${
                  isActive
                    ? 'bg-gallery-ivory text-gallery-ink font-medium'
                    : 'text-gallery-ivory/70 hover:text-gallery-ivory hover:bg-gallery-ivory/5'
                }`
              }
            >
              <Icon size={16} />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-gallery-ivory/10 space-y-2">
          <Link
            to="/"
            target="_blank"
            className="flex items-center gap-2 px-3.5 py-2 text-xs text-gallery-ivory/70 hover:text-gallery-ivory"
          >
            <ExternalLink size={14} /> View Live Site
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3.5 py-2 text-xs text-gallery-ivory/70 hover:text-gallery-ivory text-left"
          >
            <LogOut size={14} /> Sign Out
          </button>
          {user?.email && (
            <p className="px-3.5 pt-2 text-[11px] text-gallery-ivory/40 truncate">{user.email}</p>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="lg:hidden bg-gallery-ivory border-b border-gallery-beige h-14 px-4 flex items-center justify-between">
          <button type="button" onClick={() => setSidebarOpen(true)} className="p-1.5">
            <Menu size={20} />
          </button>
          <span className="font-serif text-lg">Artist CMS</span>
          <div className="w-7" />
        </header>

        <main className="flex-1 p-5 sm:p-8 lg:p-10 max-w-6xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
