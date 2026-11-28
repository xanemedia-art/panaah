import { useState } from 'react';
import { PageHero } from '../components/PageHero';
import { PanoramicRoomCard } from '../components/PanoramicRoomCard';
import { useTransitionNavigate } from '../components/TransitionLink';
import { ROOMS } from '../data/retreatData';

export function RoomsPage() {
  const transitionNavigate = useTransitionNavigate();
  const [filter, setFilter] = useState<'all' | 'signature' | 'garden'>('all');

  const filteredRooms =
    filter === 'all' ? ROOMS : ROOMS.filter((r) => r.category === filter);

  return (
    <>
      <PageHero
        eyebrow="ACCOMMODATIONS"
        title="Twelve Suites,"
        accentWord="Three Stories"
        description="Handcrafted cedar sanctuaries at Kriday Villa in Jagatsukh, Manali — overlooking snow-dusted Himalayan ridges, orchard greens, and our outdoor pool grounds."
        image="/images/DSC_2484.jpg"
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

          <div className="panoramic-rooms-stack">
            {filteredRooms.map((room) => (
              <PanoramicRoomCard
                key={room.id}
                room={room}
                enableViewTransition
                onEnquire={(r) => transitionNavigate(`/book?room=${r.slug}`)}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
export default RoomsPage;
