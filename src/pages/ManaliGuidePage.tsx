import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Car,
  Check,
  Clock,
  CloudRain,
  Leaf,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Snowflake,
  Sun,
  Tag,
  Waves,
} from 'lucide-react';
import { useState } from 'react';
import { PageHero } from '../components/PageHero';
import { ResponsiveImage } from '../components/ResponsiveImage';
import { TransitionLink } from '../components/TransitionLink';
import { NEARBY_LANDMARKS, PROPERTY_CONFIG, ROOMS } from '../data/retreatData';
import {
  AREA_COMPARISON,
  DIRECT_BOOKING_BENEFITS,
  SEASONAL_CALENDAR,
  type SeasonalCalendarEntry,
} from '../data/seoContent';

function SeasonIcon({ id }: { id: SeasonalCalendarEntry['id'] }) {
  if (id === 'snowfall') return <Snowflake size={19} />;
  if (id === 'crisp-summer') return <Sun size={19} />;
  if (id === 'misty-orchards') return <CloudRain size={19} />;
  return <Leaf size={19} />;
}

export function ManaliGuidePage() {
  const [highlightedSeason, setHighlightedSeason] = useState<'all' | SeasonalCalendarEntry['id']>('all');

  const handleJumpSeason = (id: 'all' | SeasonalCalendarEntry['id']) => {
    setHighlightedSeason(id);
    if (id !== 'all') {
      const target = document.getElementById(`season-${id}`);
      target?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  return (
    <>
      <PageHero
        eyebrow="SEASONAL & BOOKING PLAYBOOK"
        title="Manali Travel"
        accentWord="& Booking Guide"
        description="A practical five-season calendar for Jagatsukh weather, outdoor freshwater pool timings, Atal Tunnel driving notes, Left Bank vs. Mall Road stay areas, and direct booking math."
        image="/images/DSC_2409.jpg"
        crumbLabel="MANALI TRAVEL GUIDE"
      />

      {/* SECTION 1: 5-SEASON MANALI WEATHER, POOL & ROAD CALENDAR */}
      <section className="rooms-section">
        <div className="container">
          <div className="section-header-center">
            <span className="eyebrow">5-SEASON HIMALAYAN CALENDAR</span>
            <h2 className="section-heading" style={{ marginTop: '0.85rem' }}>
              Weather, Pool &amp; Road <span className="accent">Season Planner</span>
            </h2>
            <p className="section-subcopy">
              Every season at 2,050m in Jagatsukh brings its own rhythm—from Dec–Feb heated cedar
              snowfall retreats to peak May–Jun outdoor freshwater pool mornings. Jump to a season
              below or browse the complete five-season guide.
            </p>
          </div>

          <div className="filter-pills" role="group" aria-label="Jump to Manali season">
            <button
              type="button"
              className={`filter-pill${highlightedSeason === 'all' ? ' is-active' : ''}`}
              onClick={() => handleJumpSeason('all')}
            >
              All 5 Seasons
            </button>
            {SEASONAL_CALENDAR.map((season) => (
              <button
                key={season.id}
                type="button"
                className={`filter-pill${highlightedSeason === season.id ? ' is-active' : ''}`}
                onClick={() => handleJumpSeason(season.id)}
              >
                {season.months} · {season.seasonName}
              </button>
            ))}
          </div>

          <div className="editorial-table-wrap" style={{ overflowX: 'auto', marginBottom: '2.5rem' }}>
            <table className="editorial-table" aria-label="Five-season Manali weather and outdoor pool summary">
              <thead>
                <tr>
                  <th scope="col">Months</th>
                  <th scope="col">Season</th>
                  <th scope="col">Day / Night Temp</th>
                  <th scope="col">Outdoor Pool &amp; Heating Status</th>
                  <th scope="col">Recommended Suite</th>
                </tr>
              </thead>
              <tbody>
                {SEASONAL_CALENDAR.map((season) => (
                  <tr key={season.id}>
                    <th scope="row" style={{ textAlign: 'left', whiteSpace: 'nowrap', color: 'var(--gold-bright)' }}>
                      {season.months}
                    </th>
                    <td style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{season.seasonName}</td>
                    <td style={{ whiteSpace: 'nowrap', color: 'var(--text-secondary)' }}>
                      {season.dayTempCelsius} / {season.nightTempCelsius}
                    </td>
                    <td style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                      {season.id === 'crisp-summer'
                        ? 'Peak Outdoor Pool Season (8:00 AM – 6:30 PM)'
                        : season.id === 'snowfall'
                          ? 'Pool closed for winter; heated suites & cast-iron wood stove active'
                          : season.poolOperationNote}
                    </td>
                    <td style={{ whiteSpace: 'nowrap' }}>
                      <TransitionLink
                        to={`/book?room=${season.bestSuiteSlug}`}
                        style={{ color: 'var(--gold-bright)', textDecoration: 'underline', textUnderlineOffset: '3px' }}
                      >
                        {season.bestSuiteTitle}
                      </TransitionLink>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* All 5 season cards always rendered in DOM for full SEO/SSR crawlability */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {SEASONAL_CALENDAR.map((season) => {
              const isPeakPool = season.id === 'crisp-summer';
              const isWinterSnow = season.id === 'snowfall';
              const isFeaturedCard =
                highlightedSeason === season.id ||
                (highlightedSeason === 'all' && (isPeakPool || isWinterSnow));
              const suite = ROOMS.find((r) => r.slug === season.bestSuiteSlug) ?? ROOMS[0];

              return (
                <article
                  key={season.id}
                  id={`season-${season.id}`}
                  className={`luxury-card${isFeaturedCard ? ' is-featured' : ''}`}
                >
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      gap: '1rem',
                      marginBottom: '1rem',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
                      <div className="amenity-icon-badge" style={{ marginBottom: 0 }} aria-hidden="true">
                        <SeasonIcon id={season.id} />
                      </div>
                      <div>
                        <p className="room-tier" style={{ marginBottom: '0.25rem' }}>
                          {season.months} · {season.seasonName.toUpperCase()}
                          {isPeakPool && ' · OUTDOOR POOL PEAK SEASON'}
                          {isWinterSnow && ' · SNOWFALL & WOOD STOVE SEASON'}
                        </p>
                        <h3
                          style={{
                            fontFamily: 'var(--font-serif)',
                            fontSize: 'clamp(1.45rem, 2.5vw, 1.95rem)',
                            fontWeight: 400,
                            margin: 0,
                            color: 'var(--text-primary)',
                          }}
                        >
                          {season.headline}
                        </h3>
                      </div>
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        gap: '1rem',
                        fontSize: '0.82rem',
                        color: 'var(--text-secondary)',
                        padding: '0.55rem 0.9rem',
                        borderRadius: '4px',
                        border: '1px solid var(--border-subtle)',
                        background: 'rgba(16, 18, 21, 0.55)',
                      }}
                    >
                      <span>
                        Day: <strong style={{ color: 'var(--gold-bright)' }}>{season.dayTempCelsius}</strong>
                      </span>
                      <span>
                        Night: <strong style={{ color: 'var(--text-primary)' }}>{season.nightTempCelsius}</strong>
                      </span>
                    </div>
                  </div>

                  <p style={{ margin: '0 0 1.25rem', color: 'var(--text-secondary)', fontSize: '0.93rem' }}>
                    {season.atmosphere}
                  </p>

                  <div className="cards-3" style={{ gap: '1.1rem', marginBottom: '1.35rem' }}>
                    <div
                      style={{
                        padding: '1rem',
                        borderRadius: '4px',
                        border: '1px solid var(--border-subtle)',
                        background: 'rgba(20, 22, 26, 0.6)',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.45rem',
                          fontSize: '0.7rem',
                          letterSpacing: '0.16em',
                          textTransform: 'uppercase',
                          color: 'var(--gold)',
                          marginBottom: '0.45rem',
                        }}
                      >
                        <Waves size={14} aria-hidden="true" />
                        <span>Pool &amp; Suite Comfort</span>
                      </div>
                      <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                        {season.poolOperationNote}
                      </p>
                    </div>

                    <div
                      style={{
                        padding: '1rem',
                        borderRadius: '4px',
                        border: '1px solid var(--border-subtle)',
                        background: 'rgba(20, 22, 26, 0.6)',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.45rem',
                          fontSize: '0.7rem',
                          letterSpacing: '0.16em',
                          textTransform: 'uppercase',
                          color: 'var(--gold)',
                          marginBottom: '0.45rem',
                        }}
                      >
                        <Car size={14} aria-hidden="true" />
                        <span>Atal Tunnel &amp; Road Advice</span>
                      </div>
                      <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                        {season.roadAndAtalTunnelNotes}
                      </p>
                    </div>

                    <div
                      style={{
                        padding: '1rem',
                        borderRadius: '4px',
                        border: '1px solid var(--border-subtle)',
                        background: 'rgba(20, 22, 26, 0.6)',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.45rem',
                          fontSize: '0.7rem',
                          letterSpacing: '0.16em',
                          textTransform: 'uppercase',
                          color: 'var(--gold)',
                          marginBottom: '0.45rem',
                        }}
                      >
                        <Calendar size={14} aria-hidden="true" />
                        <span>Packing Checklist</span>
                      </div>
                      <ul
                        style={{
                          listStyle: 'none',
                          padding: 0,
                          margin: 0,
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '0.32rem',
                          fontSize: '0.83rem',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        {season.packingList.map((tip) => (
                          <li key={tip} style={{ display: 'flex', gap: '0.4rem', alignItems: 'flex-start' }}>
                            <Check size={13} aria-hidden="true" style={{ color: 'var(--gold-bright)', marginTop: '4px', flexShrink: 0 }} />
                            <span>{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '1rem',
                      paddingTop: '1rem',
                      borderTop: '1px solid var(--border-subtle)',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem', maxWidth: '640px' }}>
                      <div
                        style={{
                          width: '76px',
                          height: '52px',
                          borderRadius: '4px',
                          overflow: 'hidden',
                          border: '1px solid var(--border-subtle)',
                          flexShrink: 0,
                        }}
                      >
                        <ResponsiveImage
                          src={suite.image}
                          alt={`${suite.title} at Kriday Villa, Manali`}
                          sizes="96px"
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                      </div>
                      <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                        <strong style={{ color: 'var(--gold-bright)' }}>
                          Recommended Suite — {season.bestSuiteTitle} ({suite.price}):
                        </strong>{' '}
                        {season.suitePickReason}
                      </div>
                    </div>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', alignItems: 'center' }}>
                      <TransitionLink to={`/rooms/${season.bestSuiteSlug}`} className="text-link-gold">
                        SUITE DETAILS <ArrowRight size={13} />
                      </TransitionLink>
                      <TransitionLink to={`/book?room=${season.bestSuiteSlug}`} className="btn-outline-gold">
                        BOOK {season.bestSuiteTitle.toUpperCase()} <ArrowRight size={13} />
                      </TransitionLink>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 2: WHERE TO STAY IN MANALI + JAGATSUKH LANDMARK DRIVE TIMES */}
      <section className="gallery-section">
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="section-header-center">
            <span className="eyebrow">NEIGHBORHOOD PLAYBOOK</span>
            <h2 className="section-heading" style={{ marginTop: '0.85rem' }}>
              Where to Stay <span className="accent">In Manali</span>
            </h2>
            <p className="section-subcopy">
              Compare peaceful orchard living in Jagatsukh along Manali’s Left Bank Road against
              Mall Road, Old Manali, and the northern Solang approach.
            </p>
          </div>

          <div className="cards-2">
            {AREA_COMPARISON.map((area) => (
              <article
                key={area.id}
                className={`luxury-card${area.isKridayLocation ? ' is-featured' : ''}`}
                style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}
              >
                <div>
                  <p className="room-tier" style={{ marginBottom: '0.3rem' }}>
                    {area.isKridayLocation ? 'KRIDAY VILLA SANCTUARY · RECOMMENDED' : 'MANALI STAY ZONE'} ·{' '}
                    {area.distanceFromMallRoad}
                  </p>
                  <h3
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '1.65rem',
                      fontWeight: 400,
                      margin: 0,
                      color: area.isKridayLocation ? 'var(--gold-bright)' : 'var(--text-primary)',
                    }}
                  >
                    {area.areaName}
                  </h3>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', fontSize: '0.87rem', color: 'var(--text-secondary)' }}>
                  <p style={{ margin: 0 }}>
                    <strong style={{ color: 'var(--text-primary)' }}>Atmosphere &amp; Noise:</strong>{' '}
                    {area.trafficAndNoiseProfile}
                  </p>
                  <p style={{ margin: 0 }}>
                    <strong style={{ color: 'var(--text-primary)' }}>Parking &amp; Access:</strong>{' '}
                    {area.parkingAndAccess}
                  </p>
                  <p style={{ margin: 0 }}>
                    <strong style={{ color: 'var(--text-primary)' }}>Surroundings:</strong> {area.surroundings}
                  </p>
                  <p style={{ margin: 0 }}>
                    <strong style={{ color: 'var(--gold)' }}>Best Suited For:</strong> {area.bestSuitedFor}
                  </p>
                </div>

                <div
                  style={{
                    marginTop: 'auto',
                    paddingTop: '0.75rem',
                    borderTop: '1px solid var(--border-subtle)',
                    fontSize: '0.82rem',
                    color: 'var(--text-muted)',
                  }}
                >
                  <strong style={{ color: 'var(--text-secondary)' }}>Considerations:</strong>{' '}
                  {area.considerations}
                </div>
              </article>
            ))}
          </div>

          <div className="cards-2" style={{ marginTop: '2rem', alignItems: 'stretch' }}>
            <div className="luxury-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div
                  style={{
                    borderRadius: '6px',
                    overflow: 'hidden',
                    aspectRatio: '16 / 9',
                    border: '1px solid var(--border-subtle)',
                    marginBottom: '1.25rem',
                  }}
                >
                  <ResponsiveImage
                    src="/images/suite-balcony.jpg"
                    alt="Carved timber balconies framed by apple orchard boughs and snow-capped Manali mountains at Kriday Villa"
                    sizes="(max-width: 900px) 92vw, 45vw"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
                <p className="room-tier">
                  {PROPERTY_CONFIG.locationShort} · {PROPERTY_CONFIG.coordinatesDisplay}
                </p>
                <h3
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.6rem',
                    fontWeight: 400,
                    margin: '0 0 0.5rem',
                  }}
                >
                  {PROPERTY_CONFIG.displayName} Estate Access
                </h3>
                <p style={{ margin: '0 0 1rem', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  {PROPERTY_CONFIG.addressLines.join(', ')}. Complimentary 24/7 guarded SUV parking
                  right inside our gated compound with bell-desk luggage service.
                </p>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                <TransitionLink to="/contact" className="btn-outline-gold">
                  MAP &amp; TRANSFERS <ArrowRight size={14} />
                </TransitionLink>
                <a
                  href={PROPERTY_CONFIG.mapsPinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-link-gold"
                >
                  GOOGLE MAPS PIN <ArrowUpRight size={14} />
                </a>
              </div>
            </div>

            <div className="luxury-card">
              <p className="room-tier">JAGATSUKH CONNECTIVITY</p>
              <h3
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.65rem',
                  fontWeight: 400,
                  margin: '0 0 1rem',
                }}
              >
                Verified Drive Times From <span style={{ color: 'var(--gold-bright)', fontStyle: 'italic' }}>Kriday Villa</span>
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                {NEARBY_LANDMARKS.map((landmark) => (
                  <div
                    key={landmark.name}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '1rem',
                      paddingBottom: '0.65rem',
                      borderBottom: '1px solid var(--border-subtle)',
                      fontSize: '0.88rem',
                    }}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-primary)' }}>
                      <MapPin size={14} aria-hidden="true" style={{ color: 'var(--gold)', flexShrink: 0 }} />
                      {landmark.name}
                    </span>
                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.82rem', whiteSpace: 'nowrap' }}>
                      {landmark.distance} · <strong style={{ color: 'var(--gold-bright)' }}>{landmark.driveTime}</strong>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: SMART DIRECT BOOKING & TARIFF MATH */}
      <section className="rooms-section">
        <div className="container">
          <div className="section-header-center">
            <span className="eyebrow">{DIRECT_BOOKING_BENEFITS.eyebrow}</span>
            <h2 className="section-heading" style={{ marginTop: '0.85rem' }}>
              Direct Resort Privileges &amp; <span className="accent">Tariff Math</span>
            </h2>
            <p className="section-subcopy">
              Itemized EP, CP, and MAP dining upgrades, India’s ₹7,500 GST threshold clarity, 7-day
              free cancellation, and instant 10% direct booking codes.
            </p>
          </div>

          {/* EP / CP / MAP Meal Delta Table */}
          <div className="editorial-table-wrap" style={{ overflowX: 'auto', marginBottom: '2rem' }}>
            <table className="editorial-table" aria-label="EP, CP, and MAP meal plan delta breakdown">
              <thead>
                <tr>
                  <th scope="col">Plan Code</th>
                  <th scope="col">Meal Plan</th>
                  <th scope="col">Per Room / Night Delta</th>
                  <th scope="col">Dinner Upgrade vs. CP</th>
                  <th scope="col">Summary</th>
                </tr>
              </thead>
              <tbody>
                {DIRECT_BOOKING_BENEFITS.mealPlanMath.map((plan) => (
                  <tr key={plan.id}>
                    <th scope="row" style={{ textAlign: 'left', color: 'var(--gold-bright)', whiteSpace: 'nowrap' }}>
                      {plan.code}
                    </th>
                    <td style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{plan.name}</td>
                    <td style={{ whiteSpace: 'nowrap', color: 'var(--gold-bright)' }}>
                      +₹{plan.perRoomPerNightDelta.toLocaleString('en-IN')} / night
                    </td>
                    <td style={{ whiteSpace: 'nowrap', color: 'var(--text-secondary)' }}>
                      {plan.incrementalDinnerDelta > 0
                        ? `+₹${plan.incrementalDinnerDelta.toLocaleString('en-IN')} / night`
                        : '—'}
                    </td>
                    <td style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>{plan.summary}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 12% vs 18% GST Explanation & Policy Summary */}
          <div className="cards-2" style={{ marginBottom: '1.5rem' }}>
            <article className="luxury-card">
              <div className="amenity-icon-badge" aria-hidden="true">
                <ShieldCheck size={19} />
              </div>
              <p className="room-tier">TRANSPARENT TAX SLAB MATH</p>
              <h3
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.65rem',
                  fontWeight: 400,
                  margin: '0 0 0.65rem',
                }}
              >
                {DIRECT_BOOKING_BENEFITS.gstRuleSummary.standardSlabPercent}% vs.{' '}
                {DIRECT_BOOKING_BENEFITS.gstRuleSummary.aboveThresholdSlabPercent}% GST (₹
                {DIRECT_BOOKING_BENEFITS.gstRuleSummary.standardRoomRateThreshold.toLocaleString('en-IN')}{' '}
                Threshold)
              </h3>
              <p style={{ margin: '0 0 1rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                {DIRECT_BOOKING_BENEFITS.gstRuleSummary.explanation}
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                {ROOMS.map((room) => (
                  <div key={room.id} className="folio-line" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                    <span>
                      {room.title} ({room.size})
                    </span>
                    <strong style={{ color: 'var(--gold-bright)' }}>
                      ₹{room.pricePerNight.toLocaleString('en-IN')}/night · 12% base GST
                    </strong>
                  </div>
                ))}
              </div>
            </article>

            <article className="luxury-card">
              <div className="amenity-icon-badge" aria-hidden="true">
                <Clock size={19} />
              </div>
              <p className="room-tier">FLEXIBLE DIRECT TERMS</p>
              <h3
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.65rem',
                  fontWeight: 400,
                  margin: '0 0 0.65rem',
                }}
              >
                7-Day Free Cancellation &amp; Flexible Settlement
              </h3>
              <ul
                style={{
                  listStyle: 'none',
                  padding: 0,
                  margin: '0 0 1rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.55rem',
                  fontSize: '0.88rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
                  <Check size={14} aria-hidden="true" style={{ color: 'var(--gold-bright)', marginTop: '4px', flexShrink: 0 }} />
                  <span>{DIRECT_BOOKING_BENEFITS.cancellationPolicy}</span>
                </li>
                <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
                  <Check size={14} aria-hidden="true" style={{ color: 'var(--gold-bright)', marginTop: '4px', flexShrink: 0 }} />
                  <span>{DIRECT_BOOKING_BENEFITS.paymentFlexibility}</span>
                </li>
                {DIRECT_BOOKING_BENEFITS.benefits.slice(2).map((benefit) => (
                  <li key={benefit.id} style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
                    <Check size={14} aria-hidden="true" style={{ color: 'var(--gold-bright)', marginTop: '4px', flexShrink: 0 }} />
                    <span>
                      <strong style={{ color: 'var(--text-primary)' }}>{benefit.title}:</strong>{' '}
                      {benefit.description}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          </div>

          {/* KRIDAY10 & STAY3 Privilege Cards */}
          <div className="cards-2" style={{ marginBottom: '1.5rem' }}>
            {DIRECT_BOOKING_BENEFITS.promoCodes.map((promo) => (
              <article key={promo.code} className="luxury-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', marginBottom: '0.6rem' }}>
                    <span className="room-tier" style={{ margin: 0, display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                      <Tag size={13} aria-hidden="true" /> DIRECT PROMO CODE
                    </span>
                    <span style={{ color: 'var(--gold-bright)', fontWeight: 600, fontSize: '0.82rem' }}>
                      {promo.discountLabel}
                    </span>
                  </div>
                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.6rem',
                      letterSpacing: '0.16em',
                      margin: '0 0 0.35rem',
                      color: 'var(--gold-bright)',
                    }}
                  >
                    {promo.code}
                  </h3>
                  <p style={{ margin: '0 0 0.35rem', fontWeight: 500, color: 'var(--text-primary)' }}>
                    {promo.title}
                  </p>
                  <p style={{ margin: '0 0 1.2rem', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                    {promo.eligibilityNote}
                  </p>
                </div>
                <div>
                  <TransitionLink to="/book" className="btn-outline-gold">
                    APPLY {promo.code} IN BOOKING <ArrowRight size={14} />
                  </TransitionLink>
                </div>
              </article>
            ))}
          </div>

          {/* Direct WhatsApp + Booking CTA */}
          <div className="luxury-card is-featured">
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '1.5rem',
              }}
            >
              <div style={{ maxWidth: '640px' }}>
                <p className="room-tier" style={{ marginBottom: '0.35rem' }}>
                  {DIRECT_BOOKING_BENEFITS.whatsappConcierge.availability}
                </p>
                <h3
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: 'clamp(1.65rem, 2.8vw, 2.15rem)',
                    fontWeight: 400,
                    margin: '0 0 0.5rem',
                  }}
                >
                  Ready to Plan Your <span style={{ color: 'var(--gold-bright)', fontStyle: 'italic' }}>Jagatsukh Stay</span>?
                </h3>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  Reserve directly online with zero OTA markups, or speak with our on-site{' '}
                  {PROPERTY_CONFIG.displayName} concierge on{' '}
                  <strong style={{ color: 'var(--text-primary)' }}>
                    {DIRECT_BOOKING_BENEFITS.whatsappConcierge.phoneDisplay}
                  </strong>{' '}
                  or{' '}
                  <strong style={{ color: 'var(--text-primary)' }}>
                    {DIRECT_BOOKING_BENEFITS.whatsappConcierge.email}
                  </strong>{' '}
                  for suite floor requests, Jain meals, or ₹
                  {PROPERTY_CONFIG.fullBuyoutPerNight.toLocaleString('en-IN')}/night full buyouts.
                </p>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', alignItems: 'center' }}>
                <TransitionLink
                  to="/book"
                  className="btn-submit-gold"
                  style={{ width: 'auto', marginTop: 0, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
                >
                  RESERVE DIRECT ONLINE <ArrowRight size={14} />
                </TransitionLink>
                <a
                  href={DIRECT_BOOKING_BENEFITS.whatsappConcierge.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline-gold"
                >
                  <MessageCircle size={15} /> WHATSAPP CONCIERGE <ArrowUpRight size={14} />
                </a>
                <a
                  href={`tel:${PROPERTY_CONFIG.phone.replace(/\s+/g, '')}`}
                  className="btn-outline-gold"
                >
                  <Phone size={14} /> {PROPERTY_CONFIG.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
export default ManaliGuidePage;
