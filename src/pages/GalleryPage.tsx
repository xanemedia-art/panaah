import { useGSAP } from '@gsap/react';
import { ZoomIn } from 'lucide-react';
import { useRef, useState } from 'react';
import { GalleryLightbox } from '../components/GalleryLightbox';
import { PageHero } from '../components/PageHero';
import { GALLERY_ITEMS } from '../data/retreatData';
import { ensureGsapRegistered, gsap, prefersReducedMotion } from '../utils/gsapMotion';

ensureGsapRegistered();

const CATEGORIES = [
  'All',
  'Architecture',
  'Interiors',
  'Himalayan Vistas',
  'Dining & Rituals',
] as const;

export function GalleryPage() {
  const gridRef = useRef<HTMLDivElement | null>(null);
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const visibleItems =
    category === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === category);

  useGSAP(
    () => {
      const container = gridRef.current;
      if (!container || prefersReducedMotion()) return;
      if (window.matchMedia('(max-width: 767px)').matches) return;

      gsap.from('.gallery-tile', {
        opacity: 0,
        scale: 0.92,
        y: 16,
        duration: 0.42,
        stagger: { each: 0.05, from: 'center', grid: 'auto' },
        ease: 'back.out(1.2)',
        clearProps: 'transform,opacity',
      });
    },
    { scope: gridRef, dependencies: [category] }
  );

  return (
    <>
      <PageHero
        eyebrow="VISUAL JOURNEY"
        title="Inside"
        accentWord="Panaah"
        description="Explore sunlit deodar interiors, snow-lined balcony mornings, and peaceful alpine gardens across the estate."
        image="/images/suite-balcony.jpg"
        crumbLabel="GALLERY"
      />

      <section className="gallery-section">
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="filter-pills" role="tablist" aria-label="Filter gallery photos">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={category === cat}
                className={`filter-pill${category === cat ? ' is-active' : ''}`}
                onClick={() => {
                  setCategory(cat);
                  setSelectedIndex(null);
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          <div ref={gridRef} className="gallery-bento mobile-snap-reel">
            {visibleItems.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className={`gallery-tile${
                  category === 'All' && item.span === 'hero' ? ' gallery-tile--hero' : ''
                }`}
                onClick={() => setSelectedIndex(idx)}
                aria-label={`View gallery photo: ${item.alt}`}
              >
                <img src={item.src} alt={item.alt} loading="lazy" />
                <span className="gallery-tile-hover" aria-hidden="true">
                  <ZoomIn size={22} strokeWidth={1.6} />
                </span>
              </button>
            ))}
          </div>
        </div>

        <GalleryLightbox
          items={visibleItems}
          selectedIndex={selectedIndex}
          onSelectIndex={setSelectedIndex}
        />
      </section>
    </>
  );
}
export default GalleryPage;
