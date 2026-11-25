import { ZoomIn } from 'lucide-react';
import { useState } from 'react';
import { GalleryLightbox } from '../components/GalleryLightbox';
import { PageHero } from '../components/PageHero';
import { GALLERY_ITEMS } from '../data/retreatData';

const CATEGORIES = [
  'All',
  'Architecture',
  'Interiors',
  'Himalayan Vistas',
  'Dining & Rituals',
] as const;

export function GalleryPage() {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const visibleItems =
    category === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === category);

  return (
    <>
      <PageHero
        eyebrow="VISUAL JOURNEY"
        title="Inside"
        accentWord="Panaah"
        description="Explore sunlit deodar interiors, snow-lined balcony mornings, and peaceful alpine gardens across the estate."
        image="/images/valley-suite.jpg"
        crumbLabel="GALLERY"
      />

      <section className="gallery-section">
        <div className="container">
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

          <div className="gallery-bento">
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
