import { AmenitiesSection } from '../components/AmenitiesSection';
import { ContactSection } from '../components/ContactSection';
import { GallerySection } from '../components/GallerySection';
import { HeroSection } from '../components/HeroSection';
import { LuminanceQuote } from '../components/KineticText';
import { RoomsSection } from '../components/RoomsSection';
import { StorySection } from '../components/StorySection';
import { useTransitionNavigate } from '../components/TransitionLink';
import { ROOMS } from '../data/retreatData';

export function HomePage() {
  const transitionNavigate = useTransitionNavigate();

  return (
    <>
      <HeroSection onReserveClick={() => transitionNavigate('/book')} />

      <div id="home-story">
        <StorySection />
      </div>

      <section className="luminance-banner" aria-label="Sanctuary philosophy">
        <div className="container">
          <LuminanceQuote quote="“Where cedar silence meets snow-crowned horizons — a private refuge high above the valley.”" />
        </div>
      </section>

      <AmenitiesSection onDiscoverAmenity={() => transitionNavigate('/amenities')} />

      <RoomsSection
        onBookRoom={(roomTitle) => {
          const found = ROOMS.find((r) => r.title === roomTitle);
          transitionNavigate(found ? `/book?room=${found.slug}` : '/book');
        }}
      />

      <GallerySection />

      <ContactSection selectedRoom="" />
    </>
  );
}
export default HomePage;
