import { useState } from 'react';
import {
  ArrowRight,
  Clock,
  Mountain,
  ShieldCheck,
  Trees,
  UtensilsCrossed,
  Waves,
  Wind,
} from 'lucide-react';
import { AMENITIES, type AmenityItem } from '../data/retreatData';
import { ResponsiveImage } from './ResponsiveImage';

interface AmenitiesSectionProps {
  onDiscoverAmenity: (amenityTitle: string) => void;
}

function AmenityIcon({ type }: { type: AmenityItem['icon'] }) {
  switch (type) {
    case 'pool':
      return <Waves size={20} />;
    case 'mountain':
      return <Mountain size={20} />;
    case 'utensils':
      return <UtensilsCrossed size={20} />;
    case 'trees':
      return <Trees size={20} />;
    case 'shield':
      return <ShieldCheck size={20} />;
    case 'wind':
      return <Wind size={20} />;
    case 'concierge':
      return <Clock size={20} />;
  }
}

export function AmenitiesSection({ onDiscoverAmenity }: AmenitiesSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = AMENITIES[activeIndex];

  return (
    <section
      id="amenities"
      className="experience-section"
      aria-label="The Sanctuary Experience"
    >
      {AMENITIES.map((item, idx) => (
        <div
          key={item.id}
          className={`experience-bg-layer${idx === activeIndex ? ' is-active' : ''}`}
          aria-hidden="true"
        >
          <ResponsiveImage src={item.image} alt="" sizes="100vw" />
        </div>
      ))}

      <div className="experience-topo-layer" aria-hidden="true" />
      <div className="experience-overlay" aria-hidden="true" />

      <div className="container experience-inner">
        <span className="eyebrow">THE SANCTUARY EXPERIENCE</span>

        <div className="experience-layout">
          <ul className="amenity-list" role="tablist" aria-label="Sanctuary amenities">
            {AMENITIES.map((item, idx) => (
              <li key={item.id}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  className={`amenity-item-btn${idx === activeIndex ? ' is-active' : ''}`}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                >
                  <span className="amenity-num">({item.number})</span>
                  <span className="amenity-name">{item.title}</span>
                </button>
              </li>
            ))}
          </ul>

          <div className="amenity-card" role="tabpanel" aria-live="polite">
            <div className="amenity-icon-badge" aria-hidden="true">
              <AmenityIcon type={current.icon} />
            </div>
            <h3 className="amenity-card-title">{current.title}</h3>
            <p className="amenity-card-desc">{current.description}</p>
            <button
              type="button"
              className="text-link-gold"
              onClick={() => onDiscoverAmenity(current.title)}
            >
              DISCOVER MORE <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
