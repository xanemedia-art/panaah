import { useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { Preloader } from './components/Preloader';
import { ScrollElevationRail } from './components/ScrollElevationRail';
import { AboutPage } from './pages/AboutPage';
import { AmenitiesPage } from './pages/AmenitiesPage';
import { BookingPage } from './pages/BookingPage';
import { ContactPage } from './pages/ContactPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { RoomDetailPage } from './pages/RoomDetailPage';
import { RoomsPage } from './pages/RoomsPage';
import { initScrollRevealFallback } from './utils/webModern';

const ROUTE_TITLES: Record<string, string> = {
  '/': 'PANAAH — A Transcendent Himalayan Escape | Manali, India',
  '/about': 'Our Story & Heritage — PANAAH Manali',
  '/amenities': 'The Sanctuary Experience & Amenities — PANAAH Manali',
  '/rooms': 'Rooms & Suites — PANAAH Manali',
  '/gallery': 'Visual Journey Gallery — PANAAH Manali',
  '/contact': 'Location & Concierge — PANAAH Manali',
  '/book': 'Reserve Your Stay — PANAAH Booking Engine',
};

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
    return cleanup;
  }, [pathname]);

  return (
    <>
      <ScrollElevationRail />
      <Navbar />
      <main>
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
