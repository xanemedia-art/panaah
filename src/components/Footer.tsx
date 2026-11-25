import { ArrowUpRight, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { PROPERTY_CONFIG } from '../data/retreatData';
import { TransitionLink } from './TransitionLink';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <TransitionLink to="/" className="brand-wordmark">
              PANAAH
            </TransitionLink>
            <p className="footer-brand-desc">
              Your sanctuary in the mountains. A luxury retreat dedicated to providing the most
              unparalleled hospitality since 2024.
            </p>
            <div className="social-row">
              <a
                href={PROPERTY_CONFIG.mapsPinUrl}
                target="_blank"
                rel="noreferrer"
                className="social-btn"
                aria-label="Google Maps Location"
              >
                <MapPin size={15} />
              </a>
              <a
                href={`mailto:${PROPERTY_CONFIG.email}`}
                className="social-btn"
                aria-label="Email Panaah"
              >
                <Mail size={15} />
              </a>
              <a
                href={`tel:${PROPERTY_CONFIG.phone.replace(/\s+/g, '')}`}
                className="social-btn"
                aria-label="Call Panaah"
              >
                <Phone size={15} />
              </a>
              <TransitionLink to="/gallery" className="social-btn" aria-label="Visual Journey">
                <Instagram size={15} />
              </TransitionLink>
            </div>
          </div>

          <div>
            <h3 className="footer-col-title">NAVIGATION</h3>
            <ul className="footer-nav-list">
              <li><TransitionLink to="/">Home</TransitionLink></li>
              <li><TransitionLink to="/about">Our Story</TransitionLink></li>
              <li><TransitionLink to="/amenities">Amenities</TransitionLink></li>
              <li><TransitionLink to="/rooms">Rooms &amp; Suites</TransitionLink></li>
              <li><TransitionLink to="/gallery">Gallery</TransitionLink></li>
              <li><TransitionLink to="/contact">Location &amp; Contact</TransitionLink></li>
              <li><TransitionLink to="/book">Reserve a Stay</TransitionLink></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-col-title">CONTACT</h3>
            <div className="footer-contact-lines">
              <p>{PROPERTY_CONFIG.addressLines[0]}</p>
              <p>{PROPERTY_CONFIG.addressLines[1]}</p>
              <p>
                <a
                  href={`tel:${PROPERTY_CONFIG.phone.replace(/\s+/g, '')}`}
                  style={{ color: 'inherit', textDecoration: 'none' }}
                >
                  {PROPERTY_CONFIG.phone}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${PROPERTY_CONFIG.email}`}
                  style={{ color: 'inherit', textDecoration: 'none' }}
                >
                  {PROPERTY_CONFIG.email}
                </a>
              </p>
              <p>Check-in: {PROPERTY_CONFIG.checkInTime}</p>
              <p>Check-out: {PROPERTY_CONFIG.checkOutTime}</p>
              <p style={{ marginTop: '0.4rem' }}>
                <a
                  href={PROPERTY_CONFIG.mapsPinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="info-tile-link"
                >
                  Open Google Maps Pin <ArrowUpRight size={13} />
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>&copy; 2026 Panaah. All rights reserved.</span>
          <div className="footer-legal">
            <TransitionLink to="/contact">Guest Policies</TransitionLink>
            <TransitionLink to="/book">Book Direct</TransitionLink>
          </div>
        </div>
      </div>
    </footer>
  );
}
