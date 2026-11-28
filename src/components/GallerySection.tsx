import { useGSAP } from '@gsap/react';
import { ZoomIn } from 'lucide-react';
import { useRef, useState } from 'react';
import { GALLERY_ITEMS, PROPERTY_CONFIG } from '../data/retreatData';
import { ensureGsapRegistered, gsap, prefersReducedMotion } from '../utils/gsapMotion';
import { GalleryLightbox } from './GalleryLightbox';
import { MaskRevealText } from './KineticText';
import { ResponsiveImage } from './ResponsiveImage';

ensureGsapRegistered();

export function GallerySection() {
  const gridRef = useRef<HTMLDivElement | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useGSAP(
    () => {
      const container = gridRef.current;
      if (!container || prefersReducedMotion()) return;
      if (window.matchMedia('(max-width: 767px)').matches) return;

      gsap.from('.gallery-tile', {
        opacity: 0,
        scale: 0.92,
        y: 18,
        duration: 0.45,
        stagger: { each: 0.055, from: 'center', grid: 'auto' },
        ease: 'back.out(1.25)',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: container,
          start: 'top 82%',
          once: true,
        },
      });
    },
    { scope: gridRef }
  );

  return (
    <section id="gallery" className="gallery-section">
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <header className="section-header-center reveal-on-scroll">
          <span className="eyebrow">VISUAL JOURNEY</span>
          <MaskRevealText>
            <h2 className="section-heading" style={{ marginTop: '0.9rem' }}>
              Gallery
            </h2>
          </MaskRevealText>
          <p className="section-subcopy">
            A glimpse into the alpine sanctuary awaiting you at {PROPERTY_CONFIG.displayName}
          </p>
        </header>

        <div ref={gridRef} className="gallery-bento mobile-snap-reel">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className={`gallery-tile${item.span === 'hero' ? ' gallery-tile--hero' : ''}`}
              onClick={() => setSelectedIndex(idx)}
              aria-label={`View gallery photo: ${item.alt}`}
            >
              <ResponsiveImage
                src={item.src}
                alt={item.alt}
                sizes={
                  item.span === 'hero'
                    ? '(max-width: 900px) 94vw, 50vw'
                    : '(max-width: 900px) 50vw, 25vw'
                }
              />
              <span className="gallery-tile-hover" aria-hidden="true">
                <ZoomIn size={22} strokeWidth={1.6} />
              </span>
            </button>
          ))}
        </div>
      </div>

      <GalleryLightbox
        items={GALLERY_ITEMS}
        selectedIndex={selectedIndex}
        onSelectIndex={setSelectedIndex}
      />
    </section>
  );
}
