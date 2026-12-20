import { Outlet, Route, Routes } from 'react-router-dom';
import Navbar from './components/common/Navbar.jsx';
import Footer from './components/common/Footer.jsx';
import ProtectedRoute from './components/admin/ProtectedRoute.jsx';
import AdminLayout from './components/admin/AdminLayout.jsx';

import HomePage from './pages/public/HomePage.jsx';
import AboutPage from './pages/public/AboutPage.jsx';
import ArtistStatementPage from './pages/public/ArtistStatementPage.jsx';
import PortfolioPage from './pages/public/PortfolioPage.jsx';
import AvailableArtworksPage from './pages/public/AvailableArtworksPage.jsx';
import SoldArtworksPage from './pages/public/SoldArtworksPage.jsx';
import ArtworkDetailPage from './pages/public/ArtworkDetailPage.jsx';
import CollectionsPage from './pages/public/CollectionsPage.jsx';
import CollectionDetailPage from './pages/public/CollectionDetailPage.jsx';
import ExhibitionsPage from './pages/public/ExhibitionsPage.jsx';
import CommissionPage from './pages/public/CommissionPage.jsx';
import ContactPage from './pages/public/ContactPage.jsx';
import LegalPage from './pages/public/LegalPage.jsx';
import NotFoundPage from './pages/public/NotFoundPage.jsx';

import AdminLoginPage from './pages/admin/AdminLoginPage.jsx';
import DashboardOverviewPage from './pages/admin/DashboardOverviewPage.jsx';
import ArtworksManagerPage from './pages/admin/ArtworksManagerPage.jsx';
import ArtworkEditorPage from './pages/admin/ArtworkEditorPage.jsx';
import CollectionsManagerPage from './pages/admin/CollectionsManagerPage.jsx';
import ExhibitionsManagerPage from './pages/admin/ExhibitionsManagerPage.jsx';
import EnquiriesManagerPage from './pages/admin/EnquiriesManagerPage.jsx';
import ContentEditorPage from './pages/admin/ContentEditorPage.jsx';

function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-gallery-ivory text-gallery-charcoal">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      {/* Public Gallery Routes */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/statement" element={<ArtistStatementPage />} />
        <Route path="/artworks" element={<PortfolioPage />} />
        <Route path="/artworks/available" element={<AvailableArtworksPage />} />
        <Route path="/artworks/sold" element={<SoldArtworksPage />} />
        <Route path="/artworks/:slug" element={<ArtworkDetailPage />} />
        <Route path="/collections" element={<CollectionsPage />} />
        <Route path="/collections/:slug" element={<CollectionDetailPage />} />
        <Route path="/exhibitions" element={<ExhibitionsPage />} />
        <Route path="/commissions" element={<CommissionPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/privacy-policy" element={<LegalPage type="privacy" />} />
        <Route path="/terms-of-use" element={<LegalPage type="terms" />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      {/* Admin CMS Routes */}
      <Route path="/admin/login" element={<AdminLoginPage />} />
      <Route element={<ProtectedRoute />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<DashboardOverviewPage />} />
          <Route path="artworks" element={<ArtworksManagerPage />} />
          <Route path="artworks/:id" element={<ArtworkEditorPage />} />
          <Route path="collections" element={<CollectionsManagerPage />} />
          <Route path="exhibitions" element={<ExhibitionsManagerPage />} />
          <Route path="enquiries" element={<EnquiriesManagerPage />} />
          <Route path="content" element={<ContentEditorPage />} />
        </Route>
      </Route>
    </Routes>
  );
}
