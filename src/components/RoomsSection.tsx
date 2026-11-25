import { ArrowRight, BedDouble, Eye, Maximize2, Sparkles } from 'lucide-react';
import { ROOMS } from '../data/retreatData';

interface RoomsSectionProps {
  onBookRoom: (roomTitle: string) => void;
}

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

export function RoomsSection({ onBookRoom }: RoomsSectionProps) {
  return (
    <section id="rooms" className="rooms-section">
      <div className="container">
        <header className="section-header-center reveal-on-scroll">
          <span className="eyebrow">ACCOMMODATIONS</span>
          <h2 className="section-heading" style={{ marginTop: '0.9rem' }}>
            Rooms &amp; <span className="accent">Suites</span>
          </h2>
          <p className="section-subcopy">
            Each of our accommodations is a masterpiece of comfort and design
          </p>
        </header>

        <div className="rooms-stack">
          {ROOMS.map((room) => (
            <article
              key={room.id}
              className={`room-row reveal-on-scroll${room.reverse ? ' is-reversed' : ''}`}
            >
              <div className="room-media">
                <img src={room.image} alt={room.title} loading="lazy" />
                <div className="room-price-pill">{room.price}</div>
              </div>

              <div>
                <p className="room-tier">{room.tier}</p>
                <h3 className="room-title">{room.title}</h3>
                <p className="room-desc">{room.description}</p>

                <div className="room-specs">
                  {room.specs.map((spec) => (
                    <div key={spec.label} className="room-spec-item">
                      <SpecIcon type={spec.icon} />
                      <span>{spec.label}</span>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  className="text-link-gold"
                  onClick={() => onBookRoom(room.title)}
                >
                  BOOK THIS ROOM <ArrowRight size={15} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
