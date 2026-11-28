import { ShieldCheck } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { TransitionLink } from '../components/TransitionLink';
import { PROPERTY_CONFIG } from '../data/retreatData';

export function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="GUEST POLICIES & DATA CARE"
        title="Guest & Privacy"
        accentWord="Policy"
        description={`Transparent reservation data care, check-in ID compliance, direct deposit terms, and guest privacy commitments at ${PROPERTY_CONFIG.displayName}, Jagatsukh.`}
        image="/images/DSC_2350.jpg"
        crumbLabel="PRIVACY & POLICIES"
      />

      <section className="rooms-section">
        <div className="container">
          <div className="compliance-banner" style={{ marginBottom: '2.5rem' }}>
            <ShieldCheck size={18} style={{ color: 'var(--gold-bright)', flexShrink: 0 }} />
            <span>{PROPERTY_CONFIG.complianceNote}</span>
          </div>

          <div className="cards-2" style={{ gap: '1.5rem' }}>
            <article className="luxury-card">
              <p className="room-tier">01 / RESERVATION DATA COLLECTION</p>
              <h2
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.6rem',
                  fontWeight: 400,
                  margin: '0 0 0.75rem',
                }}
              >
                Information You Share With Us
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', margin: 0 }}>
                When you place a direct stay request or booking inquiry with {PROPERTY_CONFIG.displayName},
                we collect only the details necessary to confirm your accommodation, meal plan, and
                arrival transfers: guest name, phone or WhatsApp number, email address, city of
                origin, estimated check-in window, dietary notes, and special occasion requests.
              </p>
            </article>

            <article className="luxury-card">
              <p className="room-tier">02 / CHECK-IN &amp; STATUTORY ID COMPLIANCE</p>
              <h2
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.6rem',
                  fontWeight: 400,
                  margin: '0 0 0.75rem',
                }}
              >
                Mandatory Guest Verification
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', margin: 0 }}>
                Per Government of India and Himachal Pradesh Tourism hospitality regulations, all
                adult guests present valid government-issued photo identification (Aadhaar, Passport,
                Driving License, or Voter ID; plus Passport and Visa / C-Form details for
                international guests) at check-in. Identity records are stored securely solely for
                statutory compliance and never shared for marketing.
              </p>
            </article>

            <article className="luxury-card">
              <p className="room-tier">03 / DIRECT BOOKINGS, ADVANCE &amp; CANCELLATION</p>
              <h2
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.6rem',
                  fontWeight: 400,
                  margin: '0 0 0.75rem',
                }}
              >
                Clear Settlement Terms
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', margin: 0 }}>
                Direct reservations include free cancellation up to 7 days prior to scheduled
                check-in ({PROPERTY_CONFIG.checkInTime}). Guests may select a 30% reservation
                advance or request Pay at Property concierge holds. Applicable Indian GST (12% for
                suites priced ≤ ₹7,500/night; 18% for full buyouts, higher meal-bundled slabs, and
                add-ons) is itemized transparently before confirmation.
              </p>
            </article>

            <article className="luxury-card">
              <p className="room-tier">04 / CONTACT &amp; DATA REQUESTS</p>
              <h2
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.6rem',
                  fontWeight: 400,
                  margin: '0 0 0.75rem',
                }}
              >
                Zero Third-Party Data Resale
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', margin: '0 0 1.25rem' }}>
                {PROPERTY_CONFIG.displayName} never sells, rents, or distributes guest contact lists
                to third-party brokers. To update or delete an inquiry record held by our Jagatsukh
                concierge desk, write to{' '}
                <a href={`mailto:${PROPERTY_CONFIG.email}`} style={{ color: 'var(--gold-bright)' }}>
                  {PROPERTY_CONFIG.email}
                </a>{' '}
                or call{' '}
                <a
                  href={`tel:${PROPERTY_CONFIG.phone.replace(/\s+/g, '')}`}
                  style={{ color: 'var(--gold-bright)' }}
                >
                  {PROPERTY_CONFIG.phone}
                </a>
                .
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                <TransitionLink to="/book" className="btn-outline-gold">
                  BOOK DIRECT
                </TransitionLink>
                <TransitionLink to="/faq" className="btn-outline-gold">
                  READ ALL 22 FAQS
                </TransitionLink>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
export default PrivacyPage;
