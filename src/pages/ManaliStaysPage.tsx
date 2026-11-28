import { ArrowRight, Check, Compass, ShieldCheck, Sparkles, Waves } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { ResponsiveImage } from '../components/ResponsiveImage';
import { TransitionLink } from '../components/TransitionLink';
import { PROPERTY_CONFIG, ROOMS } from '../data/retreatData';
import { STAY_COMPARISON_MATRIX, TRAVELER_INTENTS } from '../data/seoContent';

const INTENT_IMAGES: Record<string, { src: string; alt: string }> = {
  'couples-honeymoon': {
    src: ROOMS[0]?.image ?? '/images/DSC_2484.jpg',
    alt: 'Studio Suite king bedroom with coffered pine ceiling and private balcony at Kriday Villa, Manali',
  },
  'family-attic-retreat': {
    src: ROOMS[2]?.image ?? '/images/DSC_2387.jpg',
    alt: 'Honey-pine gabled Family Attic loft suite at Kriday Villa in Jagatsukh, Manali',
  },
  'quiet-workation': {
    src: '/images/DSC_2350.jpg',
    alt: 'Sunlit carved armchair corner overlooking Jagatsukh hills for quiet remote work at Kriday Villa',
  },
  'pool-orchard-relaxation': {
    src: ROOMS[1]?.image ?? '/images/DSC_2348.jpg',
    alt: 'Garden Suite overlooking orchard lawns and poolside greenery at Kriday Villa, Jagatsukh',
  },
  'full-12-key-buyout': {
    src: PROPERTY_CONFIG.poolPhotoSlot,
    alt: 'Three-tier carved timber chalet and orchard pavilion across Kriday Villa 12-key resort estate',
  },
};

export function ManaliStaysPage() {
  return (
    <>
      <PageHero
        eyebrow="MANALI STAY GUIDE"
        title="Stays & Boutique Resorts"
        accentWord="In Manali"
        description="A transparent guide to Kriday Villa’s 12-key orchard sanctuary in Jagatsukh — compare stay styles, ₹3,000–₹7,500 suite tariffs, 12% GST clarity, and seasonal outdoor pool access."
        image="/images/suite-balcony.jpg"
        crumbLabel="STAYS IN MANALI"
      />

      {/* SECTION 1: TRANSPARENT STAY STYLE COMPARISON */}
      <section className="rooms-section">
        <div className="container">
          <div className="section-header-center">
            <span className="eyebrow">{STAY_COMPARISON_MATRIX.eyebrow}</span>
            <h2 className="section-heading" style={{ marginTop: '0.85rem' }}>
              How Kriday Villa Compares <span className="accent">Across Manali Stay Styles</span>
            </h2>
            <p className="section-subcopy">
              Match your Manali stay priority—from a boutique resort with an outdoor freshwater pool
              to a quiet suite hotel or 55 m² family attic—directly to verified suite tariffs.
            </p>
          </div>

          <div
            className="luxury-card"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '1.75rem',
              alignItems: 'center',
              marginBottom: '2.25rem',
            }}
          >
            <div
              style={{
                borderRadius: '6px',
                overflow: 'hidden',
                aspectRatio: '16 / 10',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <ResponsiveImage
                src={PROPERTY_CONFIG.poolPhotoSlot}
                alt="Kriday Villa three-story carved timber chalet and orchard pavilion in Jagatsukh, Manali"
                sizes="(max-width: 900px) 92vw, 46vw"
                priority
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>

            <div>
              <p className="room-tier" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                <Waves size={14} aria-hidden="true" />
                {PROPERTY_CONFIG.locationShort} · {PROPERTY_CONFIG.elevationDisplay}
              </p>
              <h3
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'clamp(1.65rem, 2.8vw, 2.2rem)',
                  fontWeight: 400,
                  margin: '0 0 0.75rem',
                  color: 'var(--text-primary)',
                }}
              >
                One 12-Key Sanctuary, Four Distinct Manali Stay Styles
              </h3>
              <p style={{ margin: '0 0 1rem', color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
                Set along quiet Duhangan Road 6.5 km south of Mall Road crowds, {PROPERTY_CONFIG.displayName}{' '}
                unites an orchard-side seasonal outdoor freshwater pool, handcrafted cedar suites, gated
                SUV parking, and cast-iron-stove hearth dining at transparent ₹3,000–₹7,500 direct rates.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                <TransitionLink to="/rooms" className="btn-outline-gold">
                  VIEW ALL SUITES <ArrowRight size={14} />
                </TransitionLink>
                <TransitionLink to="/book" className="btn-submit-gold" style={{ width: 'auto', marginTop: 0 }}>
                  CHECK DIRECT AVAILABILITY
                </TransitionLink>
              </div>
            </div>
          </div>

          <div className="editorial-table-wrap" style={{ overflowX: 'auto' }}>
            <table className="editorial-table" aria-label="Transparent Manali stay style comparison">
              <thead>
                <tr>
                  <th scope="col">Stay Style / Intent</th>
                  <th scope="col">Kriday Villa Offering &amp; Suite Fit</th>
                  <th scope="col">Starting Tariff &amp; GST</th>
                  <th scope="col">Standout Highlights</th>
                  <th scope="col">Direct Booking</th>
                </tr>
              </thead>
              <tbody>
                {STAY_COMPARISON_MATRIX.intentRows.map((row) => (
                  <tr key={row.id}>
                    <th scope="row" style={{ textAlign: 'left', verticalAlign: 'top' }}>
                      <strong style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-serif)', fontSize: '1.18rem', fontWeight: 500 }}>
                        {row.searchIntent}
                      </strong>
                    </th>
                    <td style={{ verticalAlign: 'top' }}>
                      <div style={{ color: 'var(--text-primary)', fontWeight: 500, marginBottom: '0.25rem' }}>
                        {row.kridayOfferingTitle}
                      </div>
                      <div style={{ fontSize: '0.82rem', color: 'var(--gold)' }}>
                        Suite Fit:{' '}
                        {row.recommendedRoomSlug === 'villa-buyout' ? (
                          <span>{row.recommendedRoomTitle}</span>
                        ) : (
                          <TransitionLink
                            to={`/rooms/${row.recommendedRoomSlug}`}
                            style={{ color: 'var(--gold-bright)', textDecoration: 'underline', textUnderlineOffset: '3px' }}
                          >
                            {row.recommendedRoomTitle}
                          </TransitionLink>
                        )}
                      </div>
                    </td>
                    <td style={{ verticalAlign: 'top', whiteSpace: 'nowrap' }}>
                      <div style={{ color: 'var(--gold-bright)', fontWeight: 600 }}>
                        {row.tariffLabel}
                      </div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                        {row.gstSlab} GST slab
                      </div>
                    </td>
                    <td style={{ verticalAlign: 'top' }}>
                      <ul
                        style={{
                          listStyle: 'none',
                          padding: 0,
                          margin: 0,
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '0.35rem',
                          fontSize: '0.84rem',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        {row.standoutHighlights.map((highlight) => (
                          <li key={highlight} style={{ display: 'flex', gap: '0.45rem', alignItems: 'flex-start' }}>
                            <Check size={13} aria-hidden="true" style={{ color: 'var(--gold-bright)', marginTop: '4px', flexShrink: 0 }} />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </td>
                    <td style={{ verticalAlign: 'top', whiteSpace: 'nowrap' }}>
                      <TransitionLink to={row.bookingHref} className="btn-outline-gold">
                        RESERVE <ArrowRight size={13} />
                      </TransitionLink>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* SECTION 2: VALUE VS 3-STAR / 4-STAR / 5-STAR MANALI MARKET */}
      <section className="gallery-section">
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="section-header-center">
            <span className="eyebrow">MARKET BENCHMARK &amp; CLARITY</span>
            <h2 className="section-heading" style={{ marginTop: '0.85rem' }}>
              Value vs. <span className="accent">3★ / 4★ / 5★ Manali Stays</span>
            </h2>
            <p className="section-subcopy">
              Clear, verifiable positioning comparing Kriday Villa’s ₹3,000–₹7,500 direct suite
              rates against common central Manali and luxury valley stay expectations.
            </p>
          </div>

          <div className="cards-3">
            {STAY_COMPARISON_MATRIX.benchmarkRows.map((row) => (
              <article key={row.id} className="luxury-card" style={{ display: 'flex', flexDirection: 'column' }}>
                <div className="amenity-icon-badge" aria-hidden="true">
                  <Compass size={19} />
                </div>
                <p className="room-tier">{row.typicalLocation}</p>
                <h3
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.55rem',
                    fontWeight: 400,
                    margin: '0 0 0.45rem',
                    color: 'var(--text-primary)',
                  }}
                >
                  {row.benchmarkTier}
                </h3>
                <p style={{ fontSize: '0.82rem', color: 'var(--gold-bright)', margin: '0 0 0.9rem', fontWeight: 500 }}>
                  Typical Market Band: {row.typicalTariffBand}
                </p>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', margin: '0 0 1.1rem', flexGrow: 1 }}>
                  {row.kridayValueComparison}
                </p>
                <div
                  style={{
                    paddingTop: '0.85rem',
                    borderTop: '1px solid var(--border-subtle)',
                    fontSize: '0.8rem',
                    color: 'var(--text-muted)',
                  }}
                >
                  <strong style={{ color: 'var(--gold)', fontWeight: 500 }}>Candid Tradeoff: </strong>
                  {row.transparencyNote}
                </div>
              </article>
            ))}
          </div>

          <div className="compliance-banner" role="note" style={{ marginTop: '2rem' }}>
            <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'flex-start' }}>
              <ShieldCheck size={22} aria-hidden="true" style={{ color: 'var(--gold-bright)', flexShrink: 0, marginTop: '2px' }} />
              <div>
                <p style={{ margin: '0 0 0.35rem', fontWeight: 600, color: 'var(--gold-bright)', fontSize: '0.92rem' }}>
                  {PROPERTY_CONFIG.complianceNote}
                </p>
                <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                  {STAY_COMPARISON_MATRIX.complianceDisclaimer}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: TRAVELER USE CASES (5 INTENT CARDS) */}
      <section className="rooms-section">
        <div className="container">
          <div className="section-header-center">
            <span className="eyebrow">CURATED FOR EVERY STAY INTENT</span>
            <h2 className="section-heading" style={{ marginTop: '0.85rem' }}>
              Five Ways to Experience <span className="accent">Kriday Villa</span>
            </h2>
            <p className="section-subcopy">
              Select the stay format tailored to your group—each card routes straight into our
              direct booking folio with suite and guest counts pre-filled.
            </p>
          </div>

          <div className="cards-2">
            {TRAVELER_INTENTS.map((intent) => {
              const isBuyout = intent.id === 'full-12-key-buyout';
              const media = INTENT_IMAGES[intent.id] ?? {
                src: '/images/DSC_2564.jpg',
                alt: `${intent.title} at Kriday Villa in Jagatsukh, Manali`,
              };

              return (
                <article
                  key={intent.id}
                  className={`luxury-card${isBuyout ? ' is-featured' : ''}`}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    ...(isBuyout ? { gridColumn: '1 / -1' } : {}),
                  }}
                >
                  <div
                    style={
                      isBuyout
                        ? {
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                            gap: '1.75rem',
                            alignItems: 'center',
                          }
                        : { display: 'flex', flexDirection: 'column', height: '100%' }
                    }
                  >
                    <div
                      style={{
                        borderRadius: '6px',
                        overflow: 'hidden',
                        aspectRatio: '16 / 10',
                        border: '1px solid var(--border-subtle)',
                        marginBottom: isBuyout ? 0 : '1.25rem',
                      }}
                    >
                      <ResponsiveImage
                        src={media.src}
                        alt={media.alt}
                        sizes={isBuyout ? '(max-width: 900px) 92vw, 46vw' : '(max-width: 900px) 92vw, 44vw'}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                      <p className="room-tier" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                        {isBuyout && <Sparkles size={13} aria-hidden="true" />}
                        {intent.badge} · {intent.idealFor}
                      </p>
                      <h3
                        style={{
                          fontFamily: 'var(--font-serif)',
                          fontSize: isBuyout ? '1.95rem' : '1.65rem',
                          fontWeight: 400,
                          margin: '0 0 0.45rem',
                          color: 'var(--text-primary)',
                        }}
                      >
                        {intent.title}
                      </h3>
                      <p style={{ margin: '0 0 0.9rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                        {intent.subtitle}
                      </p>

                      <div
                        className="folio-line"
                        style={{
                          paddingBlock: '0.6rem',
                          borderTop: '1px solid var(--border-subtle)',
                          borderBottom: '1px solid var(--border-subtle)',
                          marginBottom: '1rem',
                        }}
                      >
                        <span style={{ color: 'var(--text-secondary)' }}>{intent.recommendedRoomTitle}</span>
                        <strong style={{ color: 'var(--gold-bright)' }}>{intent.startingTariffLabel}</strong>
                      </div>

                      <ul
                        style={{
                          listStyle: 'none',
                          padding: 0,
                          margin: '0 0 1.4rem',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '0.45rem',
                          fontSize: '0.86rem',
                          color: 'var(--text-secondary)',
                          flexGrow: 1,
                        }}
                      >
                        {intent.highlights.map((item) => (
                          <li key={item} style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
                            <Check size={14} aria-hidden="true" style={{ color: 'var(--gold-bright)', marginTop: '4px', flexShrink: 0 }} />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div>
                        <TransitionLink
                          to={intent.bookingHref}
                          className={isBuyout ? 'btn-submit-gold' : 'btn-outline-gold'}
                          style={
                            isBuyout
                              ? { width: 'auto', marginTop: 0, display: 'inline-flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none' }
                              : undefined
                          }
                        >
                          {intent.ctaLabel} <ArrowRight size={14} />
                        </TransitionLink>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
export default ManaliStaysPage;
