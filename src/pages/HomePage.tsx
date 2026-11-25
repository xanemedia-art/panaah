import { ArrowRight, CalendarDays, Compass, Users } from 'lucide-react';
import { useState } from 'react';
import { AmenitiesSection } from '../components/AmenitiesSection';
import { ContactSection } from '../components/ContactSection';
import { GallerySection } from '../components/GallerySection';
import { HeroSection } from '../components/HeroSection';
import { RoomsSection } from '../components/RoomsSection';
import { StorySection } from '../components/StorySection';
import { TransitionLink, useTransitionNavigate } from '../components/TransitionLink';
import { ROOMS } from '../data/retreatData';

function formatIsoOffset(daysFromToday: number): string {
  const d = new Date();
  d.setDate(d.getDate() + daysFromToday);
  return d.toISOString().split('T')[0];
}

export function HomePage() {
  const transitionNavigate = useTransitionNavigate();
  const [checkIn, setCheckIn] = useState(() => formatIsoOffset(7));
  const [checkOut, setCheckOut] = useState(() => formatIsoOffset(9));
  const [adults, setAdults] = useState('2');
  const [roomSlug, setRoomSlug] = useState('mountain-view-suite');

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams({
      checkIn,
      checkOut,
      adults,
      room: roomSlug,
    });
    transitionNavigate(`/book?${params.toString()}`);
  };

  return (
    <>
      <HeroSection onReserveClick={() => transitionNavigate('/book')} />

      {/* Quick Availability Strip bridging Hero & Story */}
      <section
        aria-label="Quick availability search"
        style={{
          background: 'linear-gradient(180deg, #101215 0%, var(--bg-primary) 100%)',
          padding: '2.25rem 0 0',
        }}
      >
        <div className="container">
          <form className="quick-book-bar reveal-on-scroll" onSubmit={handleQuickSearch}>
            <div className="field">
              <label htmlFor="home-checkin">
                <CalendarDays size={11} style={{ display: 'inline', marginRight: '0.35rem' }} />
                CHECK-IN
              </label>
              <input
                id="home-checkin"
                type="date"
                min={formatIsoOffset(0)}
                value={checkIn}
                onChange={(e) => {
                  setCheckIn(e.target.value);
                  if (checkOut <= e.target.value) {
                    const next = new Date(e.target.value);
                    next.setDate(next.getDate() + 1);
                    setCheckOut(next.toISOString().split('T')[0]);
                  }
                }}
              />
            </div>

            <div className="field">
              <label htmlFor="home-checkout">
                <CalendarDays size={11} style={{ display: 'inline', marginRight: '0.35rem' }} />
                CHECK-OUT
              </label>
              <input
                id="home-checkout"
                type="date"
                min={checkIn}
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
              />
            </div>

            <div className="field">
              <label htmlFor="home-guests">
                <Users size={11} style={{ display: 'inline', marginRight: '0.35rem' }} />
                GUESTS
              </label>
              <select
                id="home-guests"
                value={adults}
                onChange={(e) => setAdults(e.target.value)}
              >
                <option value="1">1 Adult</option>
                <option value="2">2 Adults</option>
                <option value="3">3 Adults</option>
                <option value="4">4+ Adults (Group)</option>
              </select>
            </div>

            <div className="field">
              <label htmlFor="home-suite">
                <Compass size={11} style={{ display: 'inline', marginRight: '0.35rem' }} />
                PREFERRED SUITE
              </label>
              <select
                id="home-suite"
                value={roomSlug}
                onChange={(e) => setRoomSlug(e.target.value)}
              >
                {ROOMS.map((r) => (
                  <option key={r.id} value={r.slug}>
                    {r.title}
                  </option>
                ))}
                <option value="villa-buyout">Entire Estate Buyout</option>
              </select>
            </div>

            <button
              type="submit"
              className="btn-submit-gold"
              style={{ marginTop: 0, whiteSpace: 'nowrap' }}
            >
              CHECK AVAILABILITY
            </button>
          </form>
        </div>
      </section>

      <div id="home-story">
        <StorySection />
        <div
          className="container"
          style={{ marginTop: '-3.5rem', marginBottom: '4.5rem', textAlign: 'right' }}
        >
          <TransitionLink to="/about" className="text-link-gold">
            EXPLORE OUR FULL STORY &amp; ARCHITECTURE <ArrowRight size={14} />
          </TransitionLink>
        </div>
      </div>

      <section className="luminance-banner" aria-label="Sanctuary philosophy">
        <div className="container">
          <p className="luminance-quote">
            &ldquo;Where cedar silence meets snow-crowned horizons — a private refuge high above
            the valley.&rdquo;
          </p>
        </div>
      </section>

      <AmenitiesSection
        onDiscoverAmenity={() => transitionNavigate('/amenities')}
      />

      <RoomsSection
        onBookRoom={(roomTitle) => {
          const found = ROOMS.find((r) => r.title === roomTitle);
          transitionNavigate(found ? `/book?room=${found.slug}` : '/book');
        }}
      />
      <div
        className="container"
        style={{ marginTop: '-4rem', marginBottom: '5rem', textAlign: 'center' }}
      >
        <TransitionLink to="/rooms" className="btn-outline-gold">
          COMPARE ALL SUITES &amp; FLOORPLANS <ArrowRight size={14} />
        </TransitionLink>
      </div>

      <GallerySection />
      <div
        className="container"
        style={{
          marginTop: '-3.25rem',
          marginBottom: '4.5rem',
          textAlign: 'center',
          position: 'relative',
          zIndex: 2,
        }}
      >
        <TransitionLink to="/gallery" className="btn-outline-gold">
          OPEN FILTERABLE VISUAL JOURNEY <ArrowRight size={14} />
        </TransitionLink>
      </div>

      <ContactSection selectedRoom="" />
    </>
  );
}
