import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { TransitionLink, useTransitionNavigate } from './TransitionLink';

const NAV_ITEMS = [
  { label: 'HOME', to: '/' },
  { label: 'ABOUT', to: '/about' },
  { label: 'AMENITIES', to: '/amenities' },
  { label: 'ROOMS', to: '/rooms' },
  { label: 'GALLERY', to: '/gallery' },
  { label: 'CONTACT', to: '/contact' },
];

export function Navbar() {
  const [scrolledFallback, setScrolledFallback] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const transitionNavigate = useTransitionNavigate();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const supportsScrollTimeline =
      typeof CSS !== 'undefined' &&
      CSS.supports('(animation-timeline: scroll()) and (animation-range: 0% 100%)');

    if (supportsScrollTimeline) return;

    const handleScroll = () => {
      setScrolledFallback(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isRouteActive = (to: string) => {
    if (to === '/') return pathname === '/';
    return pathname === to || pathname.startsWith(`${to}/`);
  };

  return (
    <header className={`site-header${scrolledFallback ? ' is-scrolled' : ''}`}>
      <nav className="nav-inner" aria-label="Primary navigation">
        <TransitionLink to="/" className="brand-wordmark">
          PANAAH
        </TransitionLink>

        <ul className="nav-links">
          {NAV_ITEMS.map((item) => (
            <li key={item.to}>
              <TransitionLink
                to={item.to}
                className={`nav-link${isRouteActive(item.to) ? ' is-current' : ''}`}
              >
                {item.label}
              </TransitionLink>
            </li>
          ))}
        </ul>

        <div className="nav-cta-wrap">
          <button
            type="button"
            className="btn-book-nav"
            onClick={() => transitionNavigate('/book')}
          >
            BOOK NOW
          </button>
        </div>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {mobileOpen && (
        <div
          style={{
            position: 'fixed',
            top: '72px',
            left: 0,
            right: 0,
            background: 'rgba(18, 20, 24, 0.98)',
            borderBottom: '1px solid rgba(212, 175, 55, 0.25)',
            padding: '1.5rem 6vw 2rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            zIndex: 45,
          }}
        >
          {NAV_ITEMS.map((item) => (
            <TransitionLink
              key={item.to}
              to={item.to}
              className={`nav-link${isRouteActive(item.to) ? ' is-current' : ''}`}
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </TransitionLink>
          ))}
          <button
            type="button"
            className="btn-book-nav"
            style={{ marginTop: '0.5rem', alignSelf: 'flex-start' }}
            onClick={() => {
              setMobileOpen(false);
              transitionNavigate('/book');
            }}
          >
            BOOK NOW
          </button>
        </div>
      )}
    </header>
  );
}
