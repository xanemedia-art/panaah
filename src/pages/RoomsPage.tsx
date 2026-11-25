import { ArrowRight, BedDouble, Eye, Maximize2, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { PageHero } from '../components/PageHero';
import { TransitionLink, useTransitionNavigate } from '../components/TransitionLink';
import { ROOMS } from '../data/retreatData';

function SpecIcon({ type }: { type: 'size' | 'bed' | 'view' | 'feature' }) {
  switch (type) {
    case 'size':
      return <Maximize2 size={15} />;
    case 'bed':
      return <BedDouble size={15} />;
    case 'view':
      return <Eye size={15} />;
    case 'feature':
      return <Sparkles size={15} />;
  }
}

export function RoomsPage() {
  const transitionNavigate = useTransitionNavigate();
  const [filter, setFilter] = useState<'all' | 'signature' | 'garden'>('all');

  const filteredRooms =
    filter === 'all' ? ROOMS : ROOMS.filter((r) => r.category === filter);

  return (
    <>
      <PageHero
        eyebrow="ACCOMMODATIONS"
        title="Rooms &"
        accentWord="Suites"
        description="Handcrafted cedar sanctuaries overlooking snow-dusted Himalayan ridges and private alpine gardens."
        image="/images/suite-balcony.jpg"
        crumbLabel="ROOMS & SUITES"
      />

      <section className="rooms-section">
        <div className="container">
          <div className="filter-pills" role="tablist" aria-label="Filter accommodations">
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'all'}
              className={`filter-pill${filter === 'all' ? ' is-active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All Sanctuaries ({ROOMS.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'signature'}
              className={`filter-pill${filter === 'signature' ? ' is-active' : ''}`}
              onClick={() => setFilter('signature')}
            >
              Signature Suites
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'garden'}
              className={`filter-pill${filter === 'garden' ? ' is-active' : ''}`}
              onClick={() => setFilter('garden')}
            >
              Garden &amp; Terrace
            </button>
          </div>

          <div className="rooms-stack">
            {filteredRooms.map((room, idx) => (
              <article
                key={room.id}
                className={`room-row reveal-on-scroll${idx % 2 === 1 ? ' is-reversed' : ''}`}
              >
                <div
                  className="room-media curtain-reveal"
                  style={{ viewTransitionName: `suite-hero-${room.slug}` }}
                >
                  <img src={room.image} alt={room.title} loading="lazy" />
                  <div className="room-price-pill">{room.price}</div>
                </div>

                <div>
                  <p className="room-tier">{room.tier}</p>
                  <h2 className="room-title">{room.title}</h2>
                  <p className="room-desc">{room.longDescription}</p>

                  <div className="room-specs">
                    {room.specs.map((spec) => (
                      <div key={spec.label} className="room-spec-item">
                        <SpecIcon type={spec.icon} />
                        <span>{spec.label}</span>
                      </div>
                    ))}
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem', alignItems: 'center' }}>
                    <button
                      type="button"
                      className="btn-outline-gold"
                      onClick={() => transitionNavigate(`/book?room=${room.slug}`)}
                    >
                      RESERVE THIS SUITE <ArrowRight size={14} />
                    </button>
                    <TransitionLink
                      to={`/rooms/${room.slug}`}
                      className="text-link-gold"
                    >
                      VIEW FLOORPLAN &amp; DETAILS <ArrowRight size={14} />
                    </TransitionLink>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
