import { ArrowUpRight, CheckCircle2, Clock, Mail, MapPin } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { PROPERTY_CONFIG } from '../data/retreatData';
import { initFormAriaSync } from '../utils/webModern';
import { ResponsiveImage } from './ResponsiveImage';

interface ContactSectionProps {
  selectedRoom: string;
}

export function ContactSection({ selectedRoom }: ContactSectionProps) {
  const formRef = useRef<HTMLFormElement | null>(null);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [guests, setGuests] = useState('2 Guests');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [requests, setRequests] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedRoom) {
      setRequests(
        `Interested in: ${selectedRoom}. Please share availability and tailored tariff details.`
      );
      setSubmitted(false);
    }
  }, [selectedRoom]);

  useEffect(() => {
    const form = formRef.current;
    if (!form) return;
    return initFormAriaSync(form);
  }, []);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector<HTMLElement>(':invalid');
      firstInvalid?.focus();
      return;
    }
    setSubmitted(true);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <header className="section-header-center reveal-on-scroll">
          <span className="eyebrow">CONCIERGE &amp; INQUIRIES</span>
          <h2 className="section-heading" style={{ marginTop: '0.9rem' }}>
            Reserve Your <span className="accent">Escape</span>
          </h2>
          <p className="section-subcopy">
            Our team will respond within 24 hours with a personalized experience
          </p>
        </header>

        <div className="contact-grid">
          <div className="reveal-on-scroll">
            <div className="location-card">
              <ResponsiveImage
                src="/images/suite-balcony.jpg"
                alt={`${PROPERTY_CONFIG.displayName} timber balconies beneath orchard boughs and snow-capped Jagatsukh peaks`}
                sizes="(max-width: 900px) 100vw, 45vw"
              />
              <div className="location-card-caption">
                <h3 className="location-card-title">{PROPERTY_CONFIG.displayName}</h3>
                <p className="location-card-sub">
                  {PROPERTY_CONFIG.addressLines[0]} · {PROPERTY_CONFIG.addressLines[1]}
                </p>
              </div>
            </div>

            <div className="info-tiles">
              <div className="info-tile">
                <div className="info-tile-label">
                  <MapPin size={13} />
                  <span>LOCATION</span>
                </div>
                <p className="info-tile-text">
                  {PROPERTY_CONFIG.addressLines[0]}
                  <br />
                  {PROPERTY_CONFIG.addressLines[1]}
                </p>
                <a
                  href={PROPERTY_CONFIG.mapsPinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="info-tile-link"
                >
                  View on Map <ArrowUpRight size={13} />
                </a>
              </div>

              <div className="info-tile">
                <div className="info-tile-label">
                  <Mail size={13} />
                  <span>CONTACT</span>
                </div>
                <p className="info-tile-text">
                  {PROPERTY_CONFIG.phone}
                  <br />
                  {PROPERTY_CONFIG.email}
                </p>
              </div>

              <div className="info-tile">
                <div className="info-tile-label">
                  <Clock size={13} />
                  <span>CHECK-IN</span>
                </div>
                <p className="info-tile-text">{PROPERTY_CONFIG.checkInTime}</p>
              </div>

              <div className="info-tile">
                <div className="info-tile-label">
                  <Clock size={13} />
                  <span>CHECK-OUT</span>
                </div>
                <p className="info-tile-text">{PROPERTY_CONFIG.checkOutTime}</p>
              </div>
            </div>
          </div>

          <div className="booking-card reveal-on-scroll">
            <form ref={formRef} onSubmit={handleSubmit} noValidate>
              <div className="form-grid">
                <div className="field field--full">
                  <label htmlFor="full-name">FULL NAME</label>
                  <input
                    id="full-name"
                    name="fullName"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Your name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    data-error="full-name-error"
                  />
                  <div id="full-name-error" className="field-error">
                    Please enter your full name for the reservation.
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="email">EMAIL</label>
                  <span id="email-hint" className="field-hint">
                    Format: You@domain.com
                  </span>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="You@domain.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-describedby="email-hint"
                    data-error="email-error"
                  />
                  <div id="email-error" className="field-error">
                    Please enter a valid email address (e.g. You@domain.com).
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="phone">PHONE</label>
                  <span id="phone-hint" className="field-hint">
                    Include country code if outside India
                  </span>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    placeholder={PROPERTY_CONFIG.phone}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    aria-describedby="phone-hint"
                    data-error="phone-error"
                  />
                  <div id="phone-error" className="field-error">
                    Please provide a contact phone number.
                  </div>
                </div>

                <div className="field field--full">
                  <label htmlFor="guests">GUESTS</label>
                  <select
                    id="guests"
                    name="guests"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                  >
                    <option value="1 Guest">1 Guest</option>
                    <option value="2 Guests">2 Guests</option>
                    <option value="3 Guests">3 Guests</option>
                    <option value="4 Guests">4 Guests</option>
                    <option value="5+ Guests (Villa Buyout)">5+ Guests (Villa Buyout)</option>
                  </select>
                </div>

                <div className="field">
                  <label htmlFor="check-in">CHECK-IN</label>
                  <input
                    id="check-in"
                    name="checkIn"
                    type="date"
                    required
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    data-error="check-in-error"
                  />
                  <div id="check-in-error" className="field-error">
                    Please choose a preferred check-in date.
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="check-out">CHECK-OUT</label>
                  <input
                    id="check-out"
                    name="checkOut"
                    type="date"
                    required
                    min={checkIn || undefined}
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    data-error="check-out-error"
                  />
                  <div id="check-out-error" className="field-error">
                    Please choose a valid check-out date.
                  </div>
                </div>

                <div className="field field--full">
                  <label htmlFor="requests">SPECIAL REQUESTS</label>
                  <textarea
                    id="requests"
                    name="requests"
                    rows={3}
                    placeholder="Any special requests or preferences..."
                    value={requests}
                    onChange={(e) => setRequests(e.target.value)}
                  />
                </div>
              </div>

              <button type="submit" className="btn-submit-gold">
                REQUEST RESERVATION
              </button>

              {submitted && (
                <div className="booking-success-box" style={{ marginTop: '1.25rem' }} role="status">
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.6rem',
                      color: 'var(--gold-bright)',
                      marginBottom: '0.35rem',
                    }}
                  >
                    <CheckCircle2 size={18} />
                    <strong>Inquiry Received</strong>
                  </div>
                  <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                    Thank you, {fullName || 'Guest'}. Our {PROPERTY_CONFIG.displayName} Jagatsukh
                    concierge has received your inquiry for {guests} and will reply within 24 hours.
                  </p>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
