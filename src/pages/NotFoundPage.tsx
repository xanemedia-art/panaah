import { ArrowRight, BedDouble, BookOpen, CalendarCheck, Home } from 'lucide-react';
import { ResponsiveImage } from '../components/ResponsiveImage';
import { TransitionLink } from '../components/TransitionLink';
import { PROPERTY_CONFIG } from '../data/retreatData';

export function NotFoundPage() {
  return (
    <section
      className="rooms-section"
      style={{
        minHeight: 'calc(100svh - 90px)',
        display: 'grid',
        placeItems: 'center',
        paddingTop: 'calc(var(--header-height) + 3.5rem)',
        paddingBottom: '4.5rem',
      }}
    >
      <div className="container">
        <div
          className="not-found-card"
          style={{
            maxWidth: '780px',
            marginInline: 'auto',
          }}
        >
          <div style={{ textAlign: 'center' }}>
            <div
              style={{
                borderRadius: '6px',
                overflow: 'hidden',
                aspectRatio: '21 / 8',
                border: '1px solid var(--border-subtle)',
                marginBottom: '1.75rem',
              }}
            >
              <ResponsiveImage
                src="/images/DSC_2466.jpg"
                alt="Snow-dusted pine ridges seen from a warm timber windowsill at Kriday Villa in Jagatsukh, Manali"
                sizes="(max-width: 900px) 92vw, 760px"
                priority
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>

            <p className="room-tier">
              ERROR 404 · {PROPERTY_CONFIG.locationShort} · {PROPERTY_CONFIG.elevationDisplay}
            </p>

            <h1
              className="section-heading"
              style={{
                fontSize: 'clamp(2.25rem, 4.8vw, 3.35rem)',
                marginBottom: '0.85rem',
              }}
            >
              Beyond the <span className="accent">Orchard Path</span>
            </h1>

            <p
              style={{
                color: 'var(--text-secondary)',
                fontSize: '0.96rem',
                maxWidth: '580px',
                margin: '0 auto 2rem',
              }}
            >
              This mountain trail does not lead to an active page at {PROPERTY_CONFIG.displayName}.
              Step back inside our Jagatsukh sanctuary to explore cedar suites, seasonal travel
              notes, or direct reservations.
            </p>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: '0.85rem',
              }}
            >
              <TransitionLink to="/" className="btn-outline-gold">
                <Home size={14} /> HOME
              </TransitionLink>
              <TransitionLink to="/rooms" className="btn-outline-gold">
                <BedDouble size={14} /> SUITES
              </TransitionLink>
              <TransitionLink to="/manali-travel-guide" className="btn-outline-gold">
                <BookOpen size={14} /> MANALI GUIDE
              </TransitionLink>
              <TransitionLink
                to="/book"
                className="btn-submit-gold"
                style={{
                  width: 'auto',
                  marginTop: 0,
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                }}
              >
                <CalendarCheck size={14} /> RESERVE DIRECT <ArrowRight size={14} />
              </TransitionLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
export default NotFoundPage;
