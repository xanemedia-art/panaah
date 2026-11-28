import { PROPERTY_CONFIG, STORY_STATS } from '../data/retreatData';
import { MaskRevealText, StatCounter } from './KineticText';
import { ResponsiveImage } from './ResponsiveImage';

export function StorySection() {
  return (
    <section id="about" className="story-section">
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div className="story-header reveal-on-scroll">
          <span className="eyebrow">OUR STORY</span>
        </div>

        <div className="story-grid">
          <div className="story-image-frame curtain-reveal">
            <ResponsiveImage
              src="/images/DSC_2387.jpg"
              alt={`Honey-pine A-frame loft inside ${PROPERTY_CONFIG.displayName} framing deodar slopes in Jagatsukh, Manali`}
              sizes="(max-width: 900px) 100vw, 48vw"
            />
          </div>

          <div className="story-copy">
            <MaskRevealText>
              <h2 className="section-heading">
                A Sanctuary <span className="accent">Awaits</span>
              </h2>
            </MaskRevealText>

            <p className="reveal-on-scroll">
              Set along quiet Duhangan Road in historic Jagatsukh on Manali&apos;s Left Bank at
              2,050 meters, {PROPERTY_CONFIG.displayName} began as a private mountain estate
              surrounded by fruiting apple orchards and soaring deodar ridges.
            </p>
            <p className="reveal-on-scroll">
              Today, as a Himachal Tourism registered 12-key boutique resort, every corner
              harmonizes hand-carved cedar balconies and warm stone interiors with our terraced
              orchard lawns and seasonal outdoor freshwater swimming pool.
            </p>
            <p className="reveal-on-scroll">
              Removed from Mall Road traffic yet connected effortlessly to Naggar Castle, Solang
              Valley, and Atal Tunnel, {PROPERTY_CONFIG.displayName} invites unhurried mornings over
              saffron Kashmiri Kahwa and starry Himalayan nights beside our garden hearth.
            </p>

            <div className="story-stats">
              {STORY_STATS.map((stat) => (
                <StatCounter key={stat.label} value={stat.value} label={stat.label} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
