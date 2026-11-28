import { ArrowRight, Check, Clock } from 'lucide-react';
import { useState } from 'react';
import { AmenitiesSection } from '../components/AmenitiesSection';
import { PageHero } from '../components/PageHero';
import { TransitionLink, useTransitionNavigate } from '../components/TransitionLink';
import { AMENITIES } from '../data/retreatData';

const DINING_MENUS = [
  {
    id: 'himachali',
    label: 'Himachali Hearth',
    items: [
      { name: 'Steamed Siddu & Walnut Chutney', note: 'Traditional stuffed wheat delicacy with clarified ghee' },
      { name: 'Chana Madra & Jeera Pulao', note: 'Slow-simmered yogurt & cardamom Kullu curry' },
      { name: 'Kullu Trout / Herb-Crusted Paneer', note: 'Char-grilled over pine embers with mountain lemon' },
    ],
  },
  {
    id: 'breakfast',
    label: 'Sunrise & Kahwa',
    items: [
      { name: 'Saffron & Almond Kashmiri Kahwa', note: 'Served steaming on your private valley balcony' },
      { name: 'Artisanal Sourdough & Local Honey', note: 'Wild Himalayan forest honey & orchard preserves' },
      { name: 'Warm Millet Porridge & Spiced Figs', note: 'Slow-cooked with cinnamon, roasted seeds & cream' },
    ],
  },
  {
    id: 'dietary',
    label: 'Pure Veg & Jain Care',
    items: [
      { name: 'Dedicated Jain & Saatvik Preparation', note: 'Prepared fresh on request with zero onion or garlic' },
      { name: 'Bespoke Kids & Senior Comfort Bowls', note: 'Light khichdi, clear mountain broths & herbal infusions' },
      { name: 'Private Candlelight Lawn Setup', note: 'Curated 4-course tasting under the cedar canopy' },
    ],
  },
];

export function AmenitiesPage() {
  const transitionNavigate = useTransitionNavigate();
  const [menuTab, setMenuTab] = useState(DINING_MENUS[0].id);
  const currentMenu = DINING_MENUS.find((m) => m.id === menuTab) ?? DINING_MENUS[0];

  return (
    <>
      <PageHero
        eyebrow="THE SANCTUARY EXPERIENCE"
        title="Curated"
        accentWord="Amenities"
        description="From our seasonal outdoor freshwater swimming pool and 360-degree Jagatsukh mountain vistas to hearth dining and 24/7 bespoke concierge, every detail centers on unhurried ease."
        image="/images/DSC_2498.jpg"
        crumbLabel="AMENITIES"
      />

      <AmenitiesSection
        onDiscoverAmenity={() => transitionNavigate('/book')}
      />

      <section className="rooms-section">
        <div className="container">
          <div className="section-header-center reveal-on-scroll">
            <span className="eyebrow">IN DEPTH</span>
            <h2 className="section-heading" style={{ marginTop: '0.85rem' }}>
              Everything Included <span className="accent">With Your Stay</span>
            </h2>
          </div>

          <div className="cards-3">
            {AMENITIES.map((item) => (
              <article key={item.id} className="luxury-card reveal-on-scroll">
                <p className="room-tier">({item.number}) {item.tagline}</p>
                <h3
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.75rem',
                    fontWeight: 400,
                    margin: '0 0 0.75rem',
                  }}
                >
                  {item.title}
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.1rem' }}>
                  {item.description}
                </p>

                <ul
                  style={{
                    listStyle: 'none',
                    padding: 0,
                    margin: '0 0 1.25rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.5rem',
                    fontSize: '0.84rem',
                    color: 'var(--text-secondary)',
                  }}
                >
                  {item.highlights.map((h) => (
                    <li key={h} style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
                      <Check size={14} style={{ color: 'var(--gold-bright)', marginTop: '4px', flexShrink: 0 }} />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div
                  style={{
                    paddingTop: '0.85rem',
                    borderTop: '1px solid var(--border-subtle)',
                    fontSize: '0.75rem',
                    color: 'var(--gold)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                  }}
                >
                  <Clock size={13} />
                  <span>{item.timings}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="gallery-section">
        <div className="container">
          <div className="section-header-center reveal-on-scroll">
            <span className="eyebrow">CULINARY HIGHLIGHTS</span>
            <h2 className="section-heading" style={{ marginTop: '0.85rem' }}>
              From the <span className="accent">Mountain Kitchen</span>
            </h2>
          </div>

          <div className="filter-pills" role="tablist" aria-label="Dining sample menus">
            {DINING_MENUS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={tab.id === menuTab}
                className={`filter-pill${tab.id === menuTab ? ' is-active' : ''}`}
                onClick={() => setMenuTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="cards-3" role="tabpanel">
            {currentMenu.items.map((dish) => (
              <div key={dish.name} className="luxury-card">
                <h3
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.45rem',
                    fontWeight: 400,
                    margin: '0 0 0.5rem',
                    color: 'var(--gold-bright)',
                  }}
                >
                  {dish.name}
                </h3>
                <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  {dish.note}
                </p>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <TransitionLink to="/book" className="btn-outline-gold">
              CUSTOMIZE EXPERIENCES IN BOOKING <ArrowRight size={14} />
            </TransitionLink>
          </div>
        </div>
      </section>
    </>
  );
}
export default AmenitiesPage;
