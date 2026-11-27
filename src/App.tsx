import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { Preloader } from './components/Preloader';
import { ScrollElevationRail } from './components/ScrollElevationRail';
import { HomePage } from './pages/HomePage';
import { ScrollTrigger } from './utils/gsapMotion';
import { initScrollRevealFallback } from './utils/webModern';

const AboutPage = lazy(() => import('./pages/AboutPage'));
const AmenitiesPage = lazy(() => import('./pages/AmenitiesPage'));
const RoomsPage = lazy(() => import('./pages/RoomsPage'));
const RoomDetailPage = lazy(() => import('./pages/RoomDetailPage'));
const GalleryPage = lazy(() => import('./pages/GalleryPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const BookingPage = lazy(() => import('./pages/BookingPage'));

const ROUTE_TITLES: Record<string, string> = {
  '/': 'PANAAH — A Transcendent Himalayan Escape | Manali, India',
  '/about': 'Our Story & Heritage — PANAAH Manali',
  '/amenities': 'The Sanctuary Experience & Amenities — PANAAH Manali',
  '/rooms': 'Rooms & Suites — PANAAH Manali',
  '/gallery': 'Visual Journey Gallery — PANAAH Manali',
  '/contact': 'Location & Concierge — PANAAH Manali',
  '/book': 'Reserve Your Stay — PANAAH Booking Engine',
};

function RouteFallback() {
  return (
    <div
      style={{
        minHeight: '60dvh',
        display: 'grid',
        placeItems: 'center',
        color: 'var(--gold)',
        letterSpacing: '0.28em',
        fontSize: '0.72rem',
        textTransform: 'uppercase',
      }}
    >
      LOADING SANCTUARY…
    </div>
  );
}

function AppShell() {
  const { pathname } = useLocation();

  useEffect(() => {
    const title =
      ROUTE_TITLES[pathname] ??
      (pathname.startsWith('/rooms/')
        ? 'Suite Details — PANAAH Manali'
        : ROUTE_TITLES['/']);
    document.title = title;

    const cleanup = initScrollRevealFallback();
    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 180);

    return () => {
      cleanup();
      window.clearTimeout(refreshId);
    };
  }, [pathname]);

  return (
    <>
      <ScrollElevationRail />
      <Navbar />
      <main>
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/amenities" element={<AmenitiesPage />} />
            <Route path="/rooms" element={<RoomsPage />} />
            <Route path="/rooms/:slug" element={<RoomDetailPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/book" element={<BookingPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </>
  );
}

export function App() {
  const [showPreloader, setShowPreloader] = useState(true);

  const handlePreloaderDone = useCallback(() => {
    setShowPreloader(false);
  }, []);

  return (
    <BrowserRouter>
      {showPreloader && <Preloader onComplete={handlePreloaderDone} />}
      <AppShell />
    </BrowserRouter>
  );
}

export default App;
