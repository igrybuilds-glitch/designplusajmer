import { useState, useEffect, lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import { Navbar } from './components/Navbar';
import { OfferBar, isDiwaliOfferActive, OFFER_BAR_PADDING_CLASS } from './components/OfferBar';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { CookieConsent } from './components/CookieConsent';
import { AuthProvider } from './context/AuthContext';

// Direct First Paint Entry
import { HomePage } from './pages/HomePage';
import { OpeningReveal } from './components/OpeningReveal';

// Route Code Splitting: Secondary Public Pages (Loaded on demand to keep homepage bundle ultra-lean)
const AboutPage = lazy(() => import('./pages/AboutPage').then(m => ({ default: m.AboutPage })));
const TeamPage = lazy(() => import('./pages/TeamPage').then(m => ({ default: m.TeamPage })));
const ServicesPage = lazy(() => import('./pages/ServicesPage').then(m => ({ default: m.ServicesPage })));
const ServiceDetailPage = lazy(() => import('./pages/ServiceDetailPage').then(m => ({ default: m.ServiceDetailPage })));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage').then(m => ({ default: m.ProjectsPage })));
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage').then(m => ({ default: m.ProjectDetailPage })));
const ProjectDispatcher = lazy(() => import('./pages/ProjectDispatcher').then(m => ({ default: m.ProjectDispatcher })));
const LocationsPage = lazy(() => import('./pages/LocationsPage').then(m => ({ default: m.LocationsPage })));
const LocationDetailPage = lazy(() => import('./pages/LocationDetailPage').then(m => ({ default: m.LocationDetailPage })));
const BlogHubPage = lazy(() => import('./pages/BlogHubPage'));
const BlogHubArticlePage = lazy(() => import('./pages/BlogHubArticlePage'));
const BloggerPostPage = lazy(() => import('./pages/BloggerPostPage'));
const ContactPage = lazy(() => import('./pages/ContactPage').then(m => ({ default: m.ContactPage })));
const PostersPage = lazy(() => import('./pages/PostersPage').then(m => ({ default: m.PostersPage })));
const PosterCategoryPage = lazy(() => import('./pages/PosterCategoryPage').then(m => ({ default: m.PosterCategoryPage })));
const ProjectManagementPage = lazy(() => import('./pages/ProjectManagementPage').then(m => ({ default: m.ProjectManagementPage })));
const ArchitectFeesAjmerPage = lazy(() => import('./pages/ArchitectFeesAjmerPage').then(m => ({ default: m.ArchitectFeesAjmerPage })));
const HouseDesignAjmerPage = lazy(() => import('./pages/HouseDesignAjmerPage').then(m => ({ default: m.HouseDesignAjmerPage })));
const ElevationDesignAjmerPage = lazy(() => import('./pages/ElevationDesignAjmerPage').then(m => ({ default: m.ElevationDesignAjmerPage })));
const InteriorDesignerAjmerPage = lazy(() => import('./pages/InteriorDesignerAjmerPage').then(m => ({ default: m.InteriorDesignerAjmerPage })));
const VastuHomeAjmerPage = lazy(() => import('./pages/VastuHomeAjmerPage').then(m => ({ default: m.VastuHomeAjmerPage })));
const PlanApprovalAjmerPage = lazy(() => import('./pages/PlanApprovalAjmerPage').then(m => ({ default: m.PlanApprovalAjmerPage })));
const StructuralConsultancyAjmerPage = lazy(() => import('./pages/StructuralConsultancyAjmerPage').then(m => ({ default: m.StructuralConsultancyAjmerPage })));
const BestArchitectsAjmerComparisonPage = lazy(() => import('./pages/BestArchitectsAjmerComparisonPage').then(m => ({ default: m.BestArchitectsAjmerComparisonPage })));
const HinglishFaqAjmerPage = lazy(() => import('./pages/HinglishFaqAjmerPage').then(m => ({ default: m.HinglishFaqAjmerPage })));
const StructuralDrawingAjmerPage = lazy(() => import('./pages/StructuralDrawingAjmerPage').then(m => ({ default: m.StructuralDrawingAjmerPage })));
const VastuPage = lazy(() => import('./pages/VastuPage').then(m => ({ default: m.VastuPage })));
const FarmhousePage = lazy(() => import('./pages/FarmhousePage').then(m => ({ default: m.FarmhousePage })));
const PropertyValuationPage = lazy(() => import('./pages/PropertyValuationPage').then(m => ({ default: m.PropertyValuationPage })));
const CharteredEngineerCertificatesPage = lazy(() => import('./pages/CharteredEngineerCertificatesPage').then(m => ({ default: m.CharteredEngineerCertificatesPage })));
const ArchitectInJaipurPage = lazy(() => import('./pages/ArchitectInJaipurPage').then(m => ({ default: m.ArchitectInJaipurPage })));
const InteriorDesignerJaipurPage = lazy(() => import('./pages/InteriorDesignerJaipurPage').then(m => ({ default: m.InteriorDesignerJaipurPage })));
const StructuralEngineerJaipurPage = lazy(() => import('./pages/StructuralEngineerJaipurPage').then(m => ({ default: m.StructuralEngineerJaipurPage })));
const ModularKitchenAjmerPage = lazy(() => import('./pages/ModularKitchenAjmerPage').then(m => ({ default: m.ModularKitchenAjmerPage })));
const GharKaNakshaAjmerPage = lazy(() => import('./pages/GharKaNakshaAjmerPage').then(m => ({ default: m.GharKaNakshaAjmerPage })));
const ValuationEngineerAjmerPage = lazy(() => import('./pages/ValuationEngineerAjmerPage').then(m => ({ default: m.ValuationEngineerAjmerPage })));
const ProductsPage = lazy(() => import('./pages/ProductsPage').then(m => ({ default: m.ProductsPage })));
const ProductCategorySeoPage = lazy(() => import('./pages/ProductCategorySeoPage').then(m => ({ default: m.ProductCategorySeoPage })));
const ServiceGroupSeoPage = lazy(() => import('./pages/ServiceGroupSeoPage').then(m => ({ default: m.ServiceGroupSeoPage })));
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicyPage').then(m => ({ default: m.PrivacyPolicyPage })));

// Admin CMS shell + pages: ALL lazy (2026-12-21 perf fix). Static imports
// here previously forced Vite to modulepreload the ~991KB admin-panel chunk
// on every public page. AdminShell carries AdminAuthProvider +
// AdminProtectedRoute + AdminLayout; it loads only on /admin routes.
// Modals/drawers lazy + mount-on-first-open (2026-12-21 perf fix): their
// code stays out of the public entry chunk until a visitor opens them.
const ConsultationModal = lazy(() => import('./components/ConsultationModal').then(m => ({ default: m.ConsultationModal })));
const ClientAuthDrawer = lazy(() => import('./components/ClientAuthDrawer').then(m => ({ default: m.ClientAuthDrawer })));
const AdminShell = lazy(() => import('./components/admin/AdminShell').then(m => ({ default: m.AdminShell })));
const AdminLoginShell = lazy(() => import('./components/admin/AdminShell').then(m => ({ default: m.AdminLoginShell })));
import { usePageviewTracker } from './hooks/usePageviewTracker';
const AdminLoginPage = lazy(() => import('./pages/admin/AdminLoginPage').then(m => ({ default: m.AdminLoginPage })));
const AdminDashboardPage = lazy(() => import('./pages/admin/AdminDashboardPage').then(m => ({ default: m.AdminDashboardPage })));
const AdminProjectsPage = lazy(() => import('./pages/admin/AdminProjectsPage').then(m => ({ default: m.AdminProjectsPage })));
const AdminProjectEditPage = lazy(() => import('./pages/admin/AdminProjectEditPage').then(m => ({ default: m.AdminProjectEditPage })));
const AdminBlogPage = lazy(() => import('./pages/admin/AdminBlogPage').then(m => ({ default: m.AdminBlogPage })));
const AdminBlogEditPage = lazy(() => import('./pages/admin/AdminBlogEditPage').then(m => ({ default: m.AdminBlogEditPage })));
const AdminServicesPage = lazy(() => import('./pages/admin/AdminServicesPage').then(m => ({ default: m.AdminServicesPage })));
const AdminLocationsPage = lazy(() => import('./pages/admin/AdminLocationsPage').then(m => ({ default: m.AdminLocationsPage })));
const AdminMediaPage = lazy(() => import('./pages/admin/AdminMediaPage').then(m => ({ default: m.AdminMediaPage })));
const AdminSeoPage = lazy(() => import('./pages/admin/AdminSeoPage').then(m => ({ default: m.AdminSeoPage })));
const AdminMessagesPage = lazy(() => import('./pages/admin/AdminMessagesPage').then(m => ({ default: m.AdminMessagesPage })));
const AdminTeamPage = lazy(() => import('./pages/admin/AdminTeamPage').then(m => ({ default: m.AdminTeamPage })));
const AdminSettingsPage = lazy(() => import('./pages/admin/AdminSettingsPage').then(m => ({ default: m.AdminSettingsPage })));
const AdminAuditLogPage = lazy(() => import('./pages/admin/AdminAuditLogPage').then(m => ({ default: m.AdminAuditLogPage })));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then(m => ({ default: m.NotFoundPage })));

function AppContent() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');
  const offerActive = !isAdminRoute && isDiwaliOfferActive();
  usePageviewTracker();

  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [isAiStudioOpen, setIsAiStudioOpen] = useState(false);
  const [isClientPortalOpen, setIsClientPortalOpen] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({
      duration: 1.8,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.1,
      lerp: 0.08
    });
    console.log("Lenis initialized successfully 🚀");

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    const frameId = requestAnimationFrame(raf);

    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest('a');
      if (target && target.hash && target.origin === window.location.origin && target.pathname === window.location.pathname) {
        const el = document.querySelector(target.hash);
        if (el) {
          e.preventDefault();
          lenis.scrollTo(el as HTMLElement);
        }
      }
    };
    document.addEventListener('click', handleAnchorClick);

    return () => {
      cancelAnimationFrame(frameId);
      lenis.destroy();
      document.removeEventListener('click', handleAnchorClick);
    };
  }, []);

  const [consultationMounted, setConsultationMounted] = useState(false);
  const [clientPortalMounted, setClientPortalMounted] = useState(false);
  const openConsultation = () => { setConsultationMounted(true); setIsConsultationOpen(true); };
  const closeConsultation = () => setIsConsultationOpen(false);

  const openAiStudio = () => setIsAiStudioOpen(true);
  const closeAiStudio = () => setIsAiStudioOpen(false);

  const openClientPortal = () => { setClientPortalMounted(true); setIsClientPortalOpen(true); };
  const closeClientPortal = () => setIsClientPortalOpen(false);

  return (
    <div className={`min-h-screen flex flex-col antialiased ${isAdminRoute ? 'bg-[#0e0d0b] text-stone-100' : 'bg-[#FBFBF9] text-stone-900 selection:bg-amber-200 selection:text-stone-900 font-sans'}`}>
      {offerActive && (
        <div className="fixed top-0 inset-x-0 z-[60]">
          <OfferBar />
        </div>
      )}
      {!isAdminRoute && (
        <Navbar
          onOpenConsultation={openConsultation}
          onOpenAiStudio={openAiStudio}
          onOpenClientPortal={openClientPortal}
          offerBarActive={offerActive}
        />
      )}

      <div className={`flex-1 flex flex-col min-w-0 ${offerActive ? OFFER_BAR_PADDING_CLASS : ''}`}>
        {/* CLS (pass 3, 2026-11-04): fallback must reserve a full viewport of
            height. main.tsx uses createRoot (not hydration), so the first
            commit replaces the prerendered snapshot BEFORE the lazy route
            chunk arrives; with fallback={null} the page collapsed to
            navbar+footer, the footer jumped INTO the viewport, and the
            chunk's arrival pushed it back down ~1 viewport — Lighthouse
            attributed CLS 0.942 to footer#main-footer on the cost guide
            (always) and the interior page (whenever the chunk lost the
            race, hence intermittent). A min-h-screen placeholder keeps the
            footer below the fold in the transient state, so it is never a
            shift source; the branded preloader covers the gap visually. */}
        <Suspense fallback={<div className="min-h-screen" aria-hidden="true" />}>

        <Routes>
          {/* ========================================================= */}
          {/* PUBLIC CLIENT PORTAL & SHOWCASE ROUTES                     */}
          {/* ========================================================= */}
          {/* 01 Homepage */}
          <Route path="/" element={<HomePage onOpenConsultation={openConsultation} />} />

          {/* 02 Studio & Team */}
          <Route path="/about" element={<AboutPage onOpenConsultation={openConsultation} />} />
          <Route path="/studio" element={<AboutPage onOpenConsultation={openConsultation} />} />
          <Route path="/team" element={<TeamPage onOpenConsultation={openConsultation} />} />

          {/* 03 Services & Technical Drawings */}
          <Route path="/services" element={<ServicesPage onOpenConsultation={openConsultation} />} />
          <Route path="/services/:slug" element={<ServiceDetailPage onOpenConsultation={openConsultation} />} />
          <Route path="/project-management" element={<ProjectManagementPage onOpenConsultation={openConsultation} />} />
          <Route path="/architect-fees-ajmer" element={<ArchitectFeesAjmerPage onOpenConsultation={openConsultation} />} />
          <Route path="/house-design-ajmer" element={<HouseDesignAjmerPage onOpenConsultation={openConsultation} />} />
          <Route path="/3d-elevation-design-ajmer" element={<ElevationDesignAjmerPage onOpenConsultation={openConsultation} />} />
          <Route path="/interior-designer-ajmer" element={<InteriorDesignerAjmerPage onOpenConsultation={openConsultation} />} />
          <Route path="/vastu-home-design-ajmer" element={<VastuHomeAjmerPage onOpenConsultation={openConsultation} />} />
          <Route path="/building-plan-approval-ajmer" element={<PlanApprovalAjmerPage onOpenConsultation={openConsultation} />} />
          <Route path="/structural-consultancy-ajmer" element={<StructuralConsultancyAjmerPage onOpenConsultation={openConsultation} />} />
          <Route path="/best-architects-ajmer-comparison" element={<BestArchitectsAjmerComparisonPage onOpenConsultation={openConsultation} />} />
          <Route path="/hinglish-faq-ajmer" element={<HinglishFaqAjmerPage onOpenConsultation={openConsultation} />} />
          <Route path="/structural-drawing-ajmer" element={<StructuralDrawingAjmerPage onOpenConsultation={openConsultation} />} />
          <Route path="/vastu" element={<VastuPage onOpenConsultation={openConsultation} />} />
          <Route path="/farmhouse" element={<FarmhousePage onOpenConsultation={openConsultation} />} />
          <Route path="/property-valuation" element={<PropertyValuationPage onOpenConsultation={openConsultation} />} />
          <Route path="/chartered-engineer-certificates" element={<CharteredEngineerCertificatesPage onOpenConsultation={openConsultation} />} />
          <Route path="/architect-in-jaipur" element={<ArchitectInJaipurPage onOpenConsultation={openConsultation} />} />
          <Route path="/interior-designer-jaipur" element={<InteriorDesignerJaipurPage onOpenConsultation={openConsultation} />} />
          <Route path="/structural-engineer-jaipur" element={<StructuralEngineerJaipurPage onOpenConsultation={openConsultation} />} />
          <Route path="/modular-kitchen-ajmer" element={<ModularKitchenAjmerPage onOpenConsultation={openConsultation} />} />
          <Route path="/ghar-ka-naksha-ajmer" element={<GharKaNakshaAjmerPage onOpenConsultation={openConsultation} />} />
          <Route path="/valuation-engineer-ajmer" element={<ValuationEngineerAjmerPage onOpenConsultation={openConsultation} />} />
          <Route path="/products" element={<ProductsPage onOpenConsultation={openConsultation} />} />
          <Route path="/products/:categorySlug" element={<ProductCategorySeoPage onOpenConsultation={openConsultation} />} />
          <Route path="/services/group/:groupSlug" element={<ServiceGroupSeoPage onOpenConsultation={openConsultation} />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />

          {/* 04 Portfolio / Projects Engine */}
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/residential" element={<ProjectsPage initialCategory="residential" />} />
          <Route path="/projects/commercial" element={<ProjectsPage initialCategory="commercial" />} />
          <Route path="/projects/interior" element={<ProjectsPage initialCategory="interior" />} />
          <Route path="/projects/interiors" element={<ProjectsPage initialCategory="interior" />} />
          <Route path="/projects/structural" element={<ProjectsPage initialCategory="structural" />} />
          <Route path="/projects/concept" element={<ProjectsPage initialCategory="concept" />} />
          <Route path="/projects/category/:category" element={<ProjectsPage />} />
          <Route path="/projects/:category/:slug" element={<ProjectDetailPage onOpenConsultation={openConsultation} />} />
          <Route path="/projects/:param" element={<ProjectDispatcher onOpenConsultation={openConsultation} />} />

          {/* 05 Regional Service Locations */}
          <Route path="/locations" element={<LocationsPage />} />
          <Route path="/locations/:slug" element={<LocationDetailPage onOpenConsultation={openConsultation} />} />

          {/* 06 Blog Hub */}
          <Route path="/blog" element={<BlogHubPage />} />
          {/* Blogger mirror — Er. Sudhir Soni's Blogger posts, inside the blog section */}
          <Route path="/blog/blogger/:postId" element={<BloggerPostPage />} />
          <Route path="/blog/:slug" element={<BlogHubArticlePage />} />

          {/* 06b Knowledge Posters (client request 2026-10-04) */}
          <Route path="/posters" element={<PostersPage />} />
          <Route path="/posters/:category" element={<PosterCategoryPage />} />

          {/* 07 Contact & Inquiries */}
          <Route path="/contact" element={<ContactPage />} />

          {/* ========================================================= */}
          {/* PRIVATE ADMIN CMS PORTAL                                  */}
          {/* ========================================================= */}
          {/* Public Login Route */}
          <Route path="/admin/login" element={<AdminLoginShell><AdminLoginPage /></AdminLoginShell>} />

          {/* Protected Admin CMS Shell with Basic Editorial Layout */}
          <Route 
            path="/admin" 
            element={<AdminShell />}
          >
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboardPage />} />
            <Route path="projects" element={<AdminProjectsPage />} />
            <Route path="projects/new" element={<AdminProjectEditPage />} />
            <Route path="projects/:id" element={<AdminProjectEditPage />} />
            <Route path="blog" element={<AdminBlogPage />} />
            <Route path="blog/new" element={<AdminBlogEditPage />} />
            <Route path="blog/:id" element={<AdminBlogEditPage />} />
            <Route path="services" element={<AdminServicesPage />} />
            <Route path="locations" element={<AdminLocationsPage />} />
            <Route path="media" element={<AdminMediaPage />} />
            <Route path="seo" element={<AdminSeoPage />} />
            <Route path="messages" element={<AdminMessagesPage />} />
            <Route path="team" element={<AdminTeamPage />} />
            <Route path="settings" element={<AdminSettingsPage />} />
            <Route path="audit-log" element={<AdminAuditLogPage />} />
            <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
          </Route>

          {/* Public Fallback — real 404 page (2026-11-04, score-100 lane):
              previously redirected to home, a soft 404. */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        </Suspense>
      </div>

      {!isAdminRoute && <Footer />}

      {/* DPDP cookie consent banner (site-wide, once per visitor) */}
      {!isAdminRoute && <CookieConsent />}

      {/* Global Drawers & Modals */}
      {!isAdminRoute && (
        <Suspense fallback={null}>
          {consultationMounted && (
            <ConsultationModal isOpen={isConsultationOpen} onClose={closeConsultation} />
          )}
          {clientPortalMounted && (
            <ClientAuthDrawer
              isOpen={isClientPortalOpen}
              onClose={closeClientPortal}
              onOpenConsultation={openConsultation}
            />
          )}
        </Suspense>
      )}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <ScrollToTop />
        <OpeningReveal />
        <AppContent />
      </BrowserRouter>
    </AuthProvider>
  );
}
