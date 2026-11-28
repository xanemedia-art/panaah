import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ScrollElevationRail } from './components/ScrollElevationRail';
import { PROPERTY_CONFIG, ROOMS } from './data/retreatData';
import AboutPage from './pages/AboutPage';
import AmenitiesPage from './pages/AmenitiesPage';
import BookingPage from './pages/BookingPage';
import ContactPage from './pages/ContactPage';
import FaqPage from './pages/FaqPage';
import GalleryPage from './pages/GalleryPage';
import HomePage from './pages/HomePage';
import ManaliGuidePage from './pages/ManaliGuidePage';
import ManaliStaysPage from './pages/ManaliStaysPage';
import NotFoundPage from './pages/NotFoundPage';
import PrivacyPage from './pages/PrivacyPage';
import RoomDetailPage from './pages/RoomDetailPage';
import RoomsPage from './pages/RoomsPage';
import { getRouteMeta, normalizePathname } from './seo/routeMeta';
import { buildRouteSchema } from './seo/schemaGraph';
import { ScrollTrigger } from './utils/gsapMotion';
import { initScrollRevealFallback } from './utils/webModern';

const DOMAIN = PROPERTY_CONFIG.domain.replace(/\/+$/, '');

function upsertMetaTag(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLinkTag(rel: string, href: string, extraAttrs?: Record<string, string>): void {
  const selector = extraAttrs?.type
    ? `link[rel="${rel}"][type="${extraAttrs.type}"]`
    : `link[rel="${rel}"]`;
  let el = document.head.querySelector<HTMLLinkElement>(selector);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (extraAttrs) {
      for (const [k, v] of Object.entries(extraAttrs)) {
        el.setAttribute(k, v);
      }
    }
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function syncHeadForRoute(pathname: string): void {
  const meta = getRouteMeta(pathname);
  const schema = buildRouteSchema(pathname);

  document.title = meta.title;

  upsertMetaTag('name', 'description', meta.description);
  upsertMetaTag('name', 'robots', meta.robots);

  upsertMetaTag('property', 'og:site_name', PROPERTY_CONFIG.displayName);
  upsertMetaTag('property', 'og:type', meta.ogType);
  upsertMetaTag('property', 'og:title', meta.title);
  upsertMetaTag('property', 'og:description', meta.description);
  upsertMetaTag('property', 'og:url', meta.canonicalUrl);
  upsertMetaTag('property', 'og:image', meta.ogImage);
  upsertMetaTag('property', 'og:image:width', String(meta.ogImageWidth));
  upsertMetaTag('property', 'og:image:height', String(meta.ogImageHeight));
  upsertMetaTag('property', 'og:image:alt', meta.ogImageAlt);

  upsertMetaTag('name', 'twitter:card', 'summary_large_image');
  upsertMetaTag('name', 'twitter:title', meta.title);
  upsertMetaTag('name', 'twitter:description', meta.description);
  upsertMetaTag('name', 'twitter:image', meta.ogImage);
  upsertMetaTag('name', 'twitter:image:alt', meta.ogImageAlt);

  upsertLinkTag('canonical', meta.canonicalUrl);
  upsertLinkTag('alternate', `${DOMAIN}${meta.markdownPath}`, {
    type: 'text/markdown',
    title: 'Markdown Twin',
  });

  let scriptEl = document.getElementById('kriday-jsonld') as HTMLScriptElement | null;
  if (!scriptEl) {
    scriptEl = document.createElement('script');
    scriptEl.id = 'kriday-jsonld';
    scriptEl.type = 'application/ld+json';
    document.head.appendChild(scriptEl);
  }
  scriptEl.textContent = JSON.stringify(schema);
}

function RoomDetailRoute() {
  const { slug } = useParams<{ slug: string }>();
  const isKnownRoom = Boolean(slug && ROOMS.some((room) => room.slug === slug));
  return isKnownRoom ? <RoomDetailPage /> : <NotFoundPage />;
}

export function AppContent() {
  const { pathname } = useLocation();

  useEffect(() => {
    syncHeadForRoute(pathname);

    const cleanup = initScrollRevealFallback();
    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 180);

    return () => {
      cleanup();
      window.clearTimeout(refreshId);
    };
  }, [pathname]);

  const normalizedRoute = normalizePathname(pathname);

  return (
    <>
      <ScrollElevationRail />
      <Navbar />
      <main data-prerender-path={normalizedRoute}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/amenities" element={<AmenitiesPage />} />
          <Route path="/rooms" element={<RoomsPage />} />
          <Route path="/rooms/:slug" element={<RoomDetailRoute />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/book" element={<BookingPage />} />
          <Route path="/stays-in-manali" element={<ManaliStaysPage />} />
          <Route path="/manali-travel-guide" element={<ManaliGuidePage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export const AppShell = AppContent;

export function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
