import { ROOMS } from '../data/retreatData';
import { MaskRevealText } from './KineticText';
import { PanoramicRoomCard } from './PanoramicRoomCard';

interface RoomsSectionProps {
  onBookRoom: (roomTitle: string) => void;
}

export function RoomsSection({ onBookRoom }: RoomsSectionProps) {
  return (
    <section id="rooms" className="rooms-section">
      <div className="container">
        <header className="section-header-center reveal-on-scroll">
          <span className="eyebrow">ACCOMMODATIONS</span>
          <MaskRevealText>
            <h2 className="section-heading" style={{ marginTop: '0.9rem' }}>
              Three Rooms, <span className="accent">Three Stories</span>
            </h2>
          </MaskRevealText>
          <p className="section-subcopy">
            Each of our accommodations is a masterpiece of comfort and design
          </p>
        </header>

        <div className="panoramic-rooms-stack">
          {ROOMS.map((room) => (
            <PanoramicRoomCard
              key={room.id}
              room={room}
              onEnquire={(r) => onBookRoom(r.title)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
