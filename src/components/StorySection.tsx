import { STORY_STATS } from '../data/retreatData';

export function StorySection() {
  return (
    <section id="about" className="story-section">
      <div className="container">
        <div className="story-header reveal-on-scroll">
          <span className="eyebrow">OUR STORY</span>
        </div>

        <div className="story-grid">
          <div className="story-image-frame reveal-on-scroll">
            <img
              src="/images/hero-interior.jpg"
              alt="Warm pinewood chalet room inside Panaah sanctuary"
              loading="lazy"
            />
          </div>

          <div className="story-copy reveal-on-scroll">
            <h2 className="section-heading">
              A Sanctuary <span className="accent">Awaits</span>
            </h2>

            <p>
              Nestled in the heart of Manali, surrounded by majestic Himalayan peaks and lush green
              valleys, Panaah offers an unparalleled retreat where time gently surrenders to
              tranquility.
            </p>
            <p>
              Every corner of our estate has been thoughtfully crafted to harmonize with
              nature&apos;s splendor — from our elegantly appointed rooms to our serene garden spaces
              — offering a sanctuary where mountains meet luxury.
            </p>
            <p>
              The name &ldquo;Panaah&rdquo; means refuge or shelter, and that is exactly what we
              offer — a haven away from the chaos of everyday life, where you can reconnect with
              yourself and nature.
            </p>

            <div className="story-stats">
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
  );
}
