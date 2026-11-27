import { STORY_STATS } from '../data/retreatData';
import { MaskRevealText, StatCounter } from './KineticText';

export function StorySection() {
  return (
    <section id="about" className="story-section">
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div className="story-header reveal-on-scroll">
          <span className="eyebrow">OUR STORY</span>
        </div>

        <div className="story-grid">
          <div className="story-image-frame curtain-reveal">
            <img
              src="/images/DSC_2387.jpg"
              alt="Honey-pine A-frame bedroom inside Panaah framing green Manali slopes"
              loading="lazy"
            />
          </div>

          <div className="story-copy">
            <MaskRevealText>
              <h2 className="section-heading">
                A Sanctuary <span className="accent">Awaits</span>
              </h2>
            </MaskRevealText>

            <p className="reveal-on-scroll">
              Nestled in the heart of Manali, surrounded by majestic Himalayan peaks and lush green
              valleys, Panaah offers an unparalleled retreat where time gently surrenders to
              tranquility.
            </p>
            <p className="reveal-on-scroll">
              Every corner of our estate has been thoughtfully crafted to harmonize with
              nature&apos;s splendor — from our elegantly appointed rooms to our serene garden spaces
              — offering a sanctuary where mountains meet luxury.
            </p>
            <p className="reveal-on-scroll">
              The name &ldquo;Panaah&rdquo; means refuge or shelter, and that is exactly what we
              offer — a haven away from the chaos of everyday life, where you can reconnect with
              yourself and nature.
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
