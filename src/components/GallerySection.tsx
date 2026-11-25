import { ZoomIn } from 'lucide-react';
import { useState } from 'react';
import { GalleryLightbox } from '../components/GalleryLightbox';
import { GALLERY_ITEMS } from '../data/retreatData';

export function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  return (
    <section id="gallery" className="gallery-section">
      <div className="container">
        <header className="section-header-center reveal-on-scroll">
          <span className="eyebrow">VISUAL JOURNEY</span>
          <h2 className="section-heading" style={{ marginTop: '0.9rem' }}>
            Gallery
          </h2>
          <p className="section-subcopy">
            A glimpse into the paradise that awaits you at Panaah
          </p>
        </header>

        <div className="gallery-bento reveal-on-scroll">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className={`gallery-tile${item.span === 'hero' ? ' gallery-tile--hero' : ''}`}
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
        items={GALLERY_ITEMS}
        selectedIndex={selectedIndex}
        onSelectIndex={setSelectedIndex}
      />
    </section>
  );
}
