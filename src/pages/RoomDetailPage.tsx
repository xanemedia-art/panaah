import { ArrowLeft, ArrowRight, Check, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { ResponsiveImage } from '../components/ResponsiveImage';
import { TransitionLink, useTransitionNavigate } from '../components/TransitionLink';
import { MEAL_PLANS, ROOMS } from '../data/retreatData';

export function RoomDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const transitionNavigate = useTransitionNavigate();
  const room = ROOMS.find((r) => r.slug === slug) ?? ROOMS[0];
  const [selectedPhoto, setSelectedPhoto] = useState(0);

  return (
    <>
      <section className="page-hero" style={{ minHeight: '64svh' }}>
        <div
          className="page-hero-bg"
          style={{ viewTransitionName: `suite-hero-${room.slug}` }}
        >
          <ResponsiveImage
            src={room.gallery[selectedPhoto] ?? room.image}
            alt={room.title}
            priority
            sizes="100vw"
          />
        </div>
        <div className="page-hero-scrim" aria-hidden="true" />

        <div className="container page-hero-inner">
          <nav className="breadcrumb-row" aria-label="Breadcrumb">
            <TransitionLink to="/rooms">
              <ArrowLeft size={12} style={{ display: 'inline', marginRight: '0.35rem' }} />
              ALL SUITES
            </TransitionLink>
          </nav>

          <p className="room-tier">{room.tier}</p>
          <h1 className="page-hero-title">{room.title}</h1>
          <p className="page-hero-desc">{room.tagline}</p>
        </div>
      </section>

      <section className="rooms-section">
        <div className="container">
          <div className="contact-grid">
            <div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                  gap: '0.75rem',
                  marginBottom: '2rem',
                }}
              >
                {room.gallery.map((imgSrc, idx) => (
                  <button
                    key={imgSrc + idx}
                    type="button"
                    onClick={() => setSelectedPhoto(idx)}
                    aria-pressed={idx === selectedPhoto}
                    aria-label={`View suite angle ${idx + 1}`}
                    style={{
                      padding: 0,
                      borderRadius: '4px',
                      overflow: 'hidden',
                      aspectRatio: '16 / 10',
                      cursor: 'pointer',
                      border:
                        idx === selectedPhoto
                          ? '2px solid var(--gold-bright)'
                          : '1px solid var(--border-subtle)',
                    }}
                  >
                    <ResponsiveImage
                      src={imgSrc}
                      alt={`${room.title} view ${idx + 1}`}
                      sizes="(max-width: 900px) 30vw, 180px"
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </button>
                ))}
              </div>

              <h2 className="section-heading" style={{ fontSize: '2.2rem' }}>
                Suite <span className="accent">Overview</span>
              </h2>
              <p className="room-desc">{room.longDescription}</p>

              <h3
                style={{
                  fontSize: '0.72rem',
                  letterSpacing: '0.24em',
                  textTransform: 'uppercase',
                  color: 'var(--gold)',
                  margin: '2rem 0 1rem',
                }}
              >
                IN-SUITE APPOINTMENTS
              </h3>
              <div className="cards-2" style={{ gap: '0.75rem' }}>
                {room.inRoomFeatures.map((feat) => (
                  <div
                    key={feat}
                    style={{
                      display: 'flex',
                      gap: '0.55rem',
                      fontSize: '0.88rem',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <Check size={15} style={{ color: 'var(--gold-bright)', flexShrink: 0, marginTop: '4px' }} />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <aside className="folio-sticky">
              <p className="room-tier">DIRECT BOOKING TARIFF</p>
              <div
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '2.25rem',
                  color: 'var(--gold-bright)',
                  lineHeight: 1.1,
                }}
              >
                ₹{room.pricePerNight.toLocaleString('en-IN')}
                <span style={{ fontSize: '0.88rem', color: 'var(--text-muted)', fontFamily: 'var(--font-sans)' }}>
                  {' '}/ night + taxes
                </span>
              </div>

              <div className="room-specs" style={{ marginTop: '1.25rem' }}>
                {room.specs.map((spec) => (
                  <div key={spec.label} className="room-spec-item">
                    <span>{spec.label}</span>
                  </div>
                ))}
              </div>

              <p style={{ fontSize: '0.76rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                AVAILABLE MEAL PLANS
              </p>
              {MEAL_PLANS.map((plan) => (
                <div key={plan.id} className="folio-line">
                  <span>
                    {plan.name} ({plan.code})
                  </span>
                  <span style={{ color: 'var(--text-primary)' }}>
                    {plan.perNightDelta === 0
                      ? 'Included'
                      : `+₹${plan.perNightDelta.toLocaleString('en-IN')}/night`}
                  </span>
                </div>
              ))}

              <hr className="folio-divider" />

              <div
                style={{
                  display: 'flex',
                  gap: '0.55rem',
                  alignItems: 'center',
                  fontSize: '0.82rem',
                  color: 'var(--text-secondary)',
                  marginBottom: '1.25rem',
                }}
              >
                <ShieldCheck size={16} style={{ color: 'var(--gold-bright)', flexShrink: 0 }} />
                <span>{room.cancellationPolicy}</span>
              </div>

              <button
                type="button"
                className="btn-submit-gold"
                style={{ marginTop: 0 }}
                onClick={() => transitionNavigate(`/book?room=${room.slug}`)}
              >
                CHECK DATES &amp; RESERVE <ArrowRight size={14} style={{ display: 'inline', marginLeft: '0.4rem' }} />
              </button>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
export default RoomDetailPage;
