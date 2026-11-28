import { useGSAP } from '@gsap/react';
import { ArrowRight, Compass, Layers, ShieldCheck, Waves } from 'lucide-react';
import { useRef, useState } from 'react';
import { MaskRevealText, StatCounter } from '../components/KineticText';
import { PageHero } from '../components/PageHero';
import { ResponsiveImage } from '../components/ResponsiveImage';
import { TransitionLink } from '../components/TransitionLink';
import { PROPERTY_CONFIG, STORY_BEATS, STORY_STATS } from '../data/retreatData';
import { ensureGsapRegistered, gsap, prefersReducedMotion, ScrollTrigger } from '../utils/gsapMotion';

ensureGsapRegistered();

const CRAFT_PILLARS = [
  {
    icon: Layers,
    title: 'Kath-Kuni Inspired Timber',
    copy: 'Interlocking aged deodar wood and local Kullu stone masonry provide natural acoustic calm and thermal warmth against crisp 2,050m Jagatsukh nights.',
  },
  {
    icon: Waves,
    title: 'Outdoor Pool & Orchard Grounds',
    copy: 'Terraced apple-orchard lawns frame Kriday Villa’s seasonal outdoor freshwater swimming pool and sunlit cedar loungers on Manali’s serene Left Bank.',
  },
  {
    icon: Compass,
    title: 'Intimate 12-Key Boutique Scale',
    copy: 'Limited to four Studio Suites, four Garden Suites, and four Family Attics to preserve unhurried privacy, gated SUV access, and dedicated host care.',
  },
];

export function AboutPage() {
  const scrollyRef = useRef<HTMLDivElement | null>(null);
  const [activeBeat, setActiveBeat] = useState(0);

  // Desktop ScrollTrigger syncs scrollytelling beat with scroll position; mobile taps cleanly
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const container = scrollyRef.current;
      if (!container) return;

      const mm = gsap.matchMedia();
      mm.add('(min-width: 900px)', () => {
        const cards = gsap.utils.toArray<HTMLElement>('.scrolly-beat-card', container);
        cards.forEach((card, idx) => {
          ScrollTrigger.create({
            trigger: card,
            start: 'top 58%',
            end: 'bottom 42%',
            onEnter: () => setActiveBeat(idx),
            onEnterBack: () => setActiveBeat(idx),
          });
        });
      });

      return () => mm.revert();
    },
    { scope: scrollyRef }
  );

  return (
    <>
      <PageHero
        eyebrow="OUR STORY & HERITAGE"
        title="Jagatsukh"
        accentWord="Sanctuary"
        description={`Conceived on Manali’s Left Bank as a private mountain estate, ${PROPERTY_CONFIG.displayName} is now a Himachal Tourism registered 12-key boutique resort & seasonal outdoor pool sanctuary.`}
        image="/images/suite-balcony.jpg"
        crumbLabel="OUR STORY"
      />

      <section className="story-section">
        <div ref={scrollyRef} className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="section-header-center reveal-on-scroll">
            <span className="eyebrow">CHRONICLE OF THE ESTATE</span>
            <MaskRevealText>
              <h2 className="section-heading" style={{ marginTop: '0.85rem' }}>
                Rooted in <span className="accent">Left Bank Stillness</span>
              </h2>
            </MaskRevealText>
            <p className="section-subcopy">
              Scroll or tap each chapter to explore the philosophy behind {PROPERTY_CONFIG.displayName}.
            </p>
          </div>

          <div className="scrolly-grid">
            <div className="scrolly-media-sticky">
              {STORY_BEATS.map((beat, idx) => (
                <ResponsiveImage
                  key={beat.id}
                  src={beat.image}
                  alt={beat.title}
                  className={idx === activeBeat ? 'is-active' : ''}
                  sizes="(max-width: 900px) 100vw, 48vw"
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
                  <StatCounter key={stat.label} value={stat.value} label={stat.label} />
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
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="section-header-center reveal-on-scroll">
            <span className="eyebrow">ARCHITECTURAL CRAFT</span>
            <MaskRevealText>
              <h2 className="section-heading" style={{ marginTop: '0.85rem' }}>
                Designed for <span className="accent">Slow Living</span>
              </h2>
            </MaskRevealText>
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

          <div className="compliance-banner reveal-on-scroll" style={{ marginTop: '2.25rem' }}>
            <ShieldCheck size={18} aria-hidden="true" />
            <span>{PROPERTY_CONFIG.complianceNote}</span>
          </div>

          <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
            <TransitionLink to="/rooms" className="btn-outline-gold">
              EXPLORE SUITES &amp; ACCOMMODATIONS <ArrowRight size={14} />
            </TransitionLink>
          </div>
        </div>
      </section>
    </>
  );
}
export default AboutPage;
