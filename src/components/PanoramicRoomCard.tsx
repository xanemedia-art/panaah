import { ArrowUpRight, BedDouble, Eye, Maximize2, Sparkles } from 'lucide-react';
import type { RoomItem } from '../data/retreatData';
import { ResponsiveImage } from './ResponsiveImage';
import { TransitionLink } from './TransitionLink';

interface PanoramicRoomCardProps {
  room: RoomItem;
  onEnquire: (room: RoomItem) => void;
  enableViewTransition?: boolean;
}

function SpecIcon({ type }: { type: 'size' | 'bed' | 'view' | 'feature' }) {
  switch (type) {
    case 'size':
      return <Maximize2 size={14} />;
    case 'bed':
      return <BedDouble size={14} />;
    case 'view':
      return <Eye size={14} />;
    case 'feature':
      return <Sparkles size={14} />;
  }
}

export function PanoramicRoomCard({
  room,
  onEnquire,
  enableViewTransition = false,
}: PanoramicRoomCardProps) {
  return (
    <article className="panoramic-room-card reveal-on-scroll">
      <div
        className="panoramic-room-bg"
        style={enableViewTransition ? { viewTransitionName: `suite-hero-${room.slug}` } : undefined}
      >
        <ResponsiveImage
          src={room.image}
          alt={room.title}
          sizes="(max-width: 900px) 94vw, 1120px"
        />
      </div>
      <div className="panoramic-room-scrim" aria-hidden="true" />

      <div className="panoramic-room-top">
        <span className="panoramic-tier-pill">{room.tier}</span>
      </div>

      <div className="panoramic-room-bottom">
        <div className="panoramic-room-info">
          <p className="panoramic-tagline">{room.tagline}</p>
          <h3 className="panoramic-title">
            <TransitionLink to={`/rooms/${room.slug}`} className="panoramic-title-link">
              {room.title}
            </TransitionLink>
          </h3>
          <p className="panoramic-desc">{room.description}</p>

          <div className="panoramic-specs-row">
            {room.specs.map((spec) => (
              <span key={spec.label} className="panoramic-spec-chip">
                <SpecIcon type={spec.icon} />
                <span>{spec.label}</span>
              </span>
            ))}
          </div>
        </div>

        <div className="panoramic-room-action">
          <div className="panoramic-price-block">
            <span className="panoramic-price-from">From</span>
            <span className="panoramic-price-amount">
              ₹{room.pricePerNight.toLocaleString('en-IN')}
            </span>
            <span className="panoramic-price-unit">/ night</span>
          </div>

          <button
            type="button"
            className="btn-enquire-card"
            onClick={() => onEnquire(room)}
          >
            ENQUIRE <ArrowUpRight size={14} />
          </button>
        </div>
      </div>
    </article>
  );
}
