import { ArrowRight, Compass, Layers, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { PageHero } from '../components/PageHero';
import { TransitionLink } from '../components/TransitionLink';
import { STORY_BEATS, STORY_STATS } from '../data/retreatData';

const CRAFT_PILLARS = [
  {
    icon: Layers,
    title: 'Kath-Kuni Inspired Timber',
    copy: 'Interlocking aged deodar wood and local Kullu slate provide natural thermal insulation against crisp Himalayan nights.',
  },
  {
    icon: Compass,
    title: '2,050m Sightline Orientation',
    copy: 'Every balcony and picture window is oriented to capture morning alpine sun while sheltering terraces from valley gusts.',
  },
  {
    icon: Sparkles,
    title: 'Intimate 12-Key Sanctuary',
    copy: 'Limited room count preserves unhurried privacy, quiet garden paths, and personalized host attention for every guest.',
  },
];

export function AboutPage() {
  const [activeBeat, setActiveBeat] = useState(0);

  return (
    <>
      <PageHero
        eyebrow="OUR STORY & HERITAGE"
        title="A Sanctuary"
        accentWord="Awaits"
        description="Conceived as a quiet mountain refuge in Manali, Panaah brings together traditional Himachali craft and restorative luxury."
        image="/images/hero-interior.jpg"
        crumbLabel="OUR STORY"
      />

      <section className="story-section">
        <div className="container">
          <div className="section-header-center reveal-on-scroll">
            <span className="eyebrow">CHRONICLE OF THE ESTATE</span>
            <h2 className="section-heading" style={{ marginTop: '0.85rem' }}>
              Rooted in <span className="accent">Mountain Stillness</span>
            </h2>
            <p className="section-subcopy">
              Select or scroll through each chapter to explore the philosophy behind Panaah.
            </p>
          </div>

          <div className="scrolly-grid">
            <div className="scrolly-media-sticky">
              {STORY_BEATS.map((beat, idx) => (
                <img
                  key={beat.id}
                  src={beat.image}
                  alt={beat.title}
                  className={idx === activeBeat ? 'is-active' : ''}
                />
              ))}
              <div className="scrolly-caption-pill">
                <strong style={{ color: 'var(--gold-bright)', marginRight: '0.5rem' }}>
                  {STORY_BEATS[activeBeat].chapter}
                </strong>
                {STORY_BEATS[activeBeat].focalCaption}
              </div>
            </div>

            <div className="scrolly-beats">
              {STORY_BEATS.map((beat, idx) => (
                <article
                  key={beat.id}
                  className={`scrolly-beat-card reveal-on-scroll${
                    idx === activeBeat ? ' is-active' : ''
                  }`}
                  onMouseEnter={() => setActiveBeat(idx)}
                  onClick={() => setActiveBeat(idx)}
                >
                  <p className="room-tier">{beat.chapter}</p>
                  <h3 className="room-title" style={{ fontSize: '1.95rem' }}>
                    {beat.title}
                  </h3>
                  <p className="room-desc" style={{ marginBottom: 0 }}>
                    {beat.body}
                  </p>
                </article>
              ))}

              <div className="story-stats" style={{ marginTop: '0.5rem' }}>
                {STORY_STATS.map((stat) => (
                  <div key={stat.label}>
                    <div className="stat-value">{stat.value}</div>
                    <div className="stat-label">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="gallery-section"
        style={{ paddingBlock: 'clamp(4rem, 7vw, 6.5rem)' }}
      >
        <div className="container">
          <div className="section-header-center reveal-on-scroll">
            <span className="eyebrow">ARCHITECTURAL CRAFT</span>
            <h2 className="section-heading" style={{ marginTop: '0.85rem' }}>
              Designed for <span className="accent">Slow Living</span>
            </h2>
          </div>

          <div className="cards-3">
            {CRAFT_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article key={pillar.title} className="luxury-card reveal-on-scroll">
                  <div className="amenity-icon-badge" aria-hidden="true">
                    <Icon size={20} />
                  </div>
                  <h3
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '1.55rem',
                      fontWeight: 400,
                      margin: '0 0 0.7rem',
                    }}
                  >
                    {pillar.title}
                  </h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', margin: 0 }}>
                    {pillar.copy}
                  </p>
                </article>
              );
            })}
          </div>

          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <TransitionLink to="/rooms" className="btn-outline-gold">
              EXPLORE SUITES &amp; ACCOMMODATIONS <ArrowRight size={14} />
            </TransitionLink>
          </div>
        </div>
      </section>
    </>
  );
}
