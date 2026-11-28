import { ArrowUpRight, Check, Compass, Copy, MapPin, Navigation, Plane, Car } from 'lucide-react';
import { useState } from 'react';
import { ContactSection } from '../components/ContactSection';
import { PageHero } from '../components/PageHero';
import { NEARBY_LANDMARKS, PROPERTY_CONFIG } from '../data/retreatData';

export function ContactPage() {
  const [copied, setCopied] = useState(false);

  const handleCopyCoords = async () => {
    try {
      await navigator.clipboard.writeText(PROPERTY_CONFIG.coordinatesDisplay);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <PageHero
        eyebrow="LOCATION & CONCIERGE"
        title="Find Your"
        accentWord="Sanctuary"
        description={`Anchored to our Duhangan Road, Jagatsukh pin in Manali — with private SUV transfers, landmark drive times, and 24-hour ${PROPERTY_CONFIG.displayName} concierge assistance.`}
        image="/images/DSC_2564.jpg"
        crumbLabel="LOCATION & CONTACT"
      />

      <section className="rooms-section" style={{ paddingBottom: '2rem' }}>
        <div className="container">
          <div className="contact-grid">
            <div>
              <div className="map-embed-frame">
                <iframe
                  title={`${PROPERTY_CONFIG.displayName} Jagatsukh Manali Google Maps Location`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  src={`https://maps.google.com/maps?q=${PROPERTY_CONFIG.mapsEmbedQuery}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                />
              </div>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '0.85rem',
                  marginTop: '1.15rem',
                  alignItems: 'center',
                }}
              >
                <a
                  href={PROPERTY_CONFIG.mapsPinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline-gold"
                >
                  <Navigation size={14} /> OPEN EXACT MAPS PIN <ArrowUpRight size={14} />
                </a>

                <button
                  type="button"
                  onClick={() => void handleCopyCoords()}
                  style={{
                    background: 'var(--bg-elevated)',
                    border: '1px solid var(--border-subtle)',
                    color: 'var(--text-secondary)',
                    padding: '0.78rem 1.1rem',
                    borderRadius: '4px',
                    fontSize: '0.74rem',
                    letterSpacing: '0.12em',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                  }}
                >
                  {copied ? <Check size={14} style={{ color: '#4ade80' }} /> : <Copy size={14} />}
                  {copied ? 'COPIED GPS' : PROPERTY_CONFIG.coordinatesDisplay}
                </button>
              </div>
            </div>

            <div className="luxury-card">
              <p className="room-tier">DISTANCES FROM PIN</p>
              <h2 className="section-heading" style={{ fontSize: '2rem', marginBottom: '1.1rem' }}>
                Nearby <span className="accent">Landmarks</span>
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                {NEARBY_LANDMARKS.map((lm) => (
                  <div
                    key={lm.name}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      paddingBottom: '0.65rem',
                      borderBottom: '1px solid var(--border-subtle)',
                      fontSize: '0.88rem',
                    }}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                      <MapPin size={14} style={{ color: 'var(--gold)' }} />
                      {lm.name}
                    </span>
                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>
                      {lm.distance} · <strong style={{ color: 'var(--gold-bright)' }}>{lm.driveTime}</strong>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="cards-3" style={{ marginTop: '2.5rem' }}>
            <article className="luxury-card">
              <div className="amenity-icon-badge" aria-hidden="true">
                <Plane size={19} />
              </div>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.45rem', margin: '0 0 0.5rem' }}>
                By Air (Bhuntar — KUU)
              </h3>
              <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                Daily flights connect Delhi &amp; Chandigarh to Kullu–Manali Airport (45 km). Our
                concierge arranges private 90-minute SUV pickups straight to our gated Jagatsukh
                compound.
              </p>
            </article>

            <article className="luxury-card">
              <div className="amenity-icon-badge" aria-hidden="true">
                <Car size={19} />
              </div>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.45rem', margin: '0 0 0.5rem' }}>
                Scenic Mountain Drive
              </h3>
              <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                Approx. 6 hours from Chandigarh and 10–11 hours from New Delhi via NH3, with
                complimentary secure gated parking on arrival.
              </p>
            </article>

            <article className="luxury-card">
              <div className="amenity-icon-badge" aria-hidden="true">
                <Compass size={19} />
              </div>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.45rem', margin: '0 0 0.5rem' }}>
                Last-Mile Pin Guidance
              </h3>
              <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                Follow our exact Google Maps pin for smooth mountain-road turn-offs, or share
                your live location with our host desk 30 minutes prior to arrival.
              </p>
            </article>
          </div>
        </div>
      </section>

      <ContactSection selectedRoom="" />
    </>
  );
}
export default ContactPage;
