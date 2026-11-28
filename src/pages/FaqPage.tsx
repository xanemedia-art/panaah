import { ArrowRight, ArrowUpRight, ChevronDown, Mail, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { PageHero } from '../components/PageHero';
import { TransitionLink } from '../components/TransitionLink';
import { PROPERTY_CONFIG } from '../data/retreatData';
import { KRIDAY_FAQS, type KridayFaqItem } from '../data/seoContent';

type FaqFilterCategory = 'All' | KridayFaqItem['category'];

const FAQ_CATEGORIES: FaqFilterCategory[] = [
  'All',
  'Resort & Pool',
  'Suites & Tariffs',
  'Location & Access',
  'Dining & Seasons',
  'Direct Booking',
];

export function FaqPage() {
  const [activeCategory, setActiveCategory] = useState<FaqFilterCategory>('All');
  const [openIds, setOpenIds] = useState<Set<string>>(
    () => new Set(KRIDAY_FAQS.slice(0, 4).map((faq) => faq.id))
  );

  const visibleFaqs =
    activeCategory === 'All'
      ? KRIDAY_FAQS
      : KRIDAY_FAQS.filter((faq) => faq.category === activeCategory);

  const countForCategory = (cat: FaqFilterCategory) =>
    cat === 'All'
      ? KRIDAY_FAQS.length
      : KRIDAY_FAQS.filter((faq) => faq.category === cat).length;

  const handleToggle = (id: string, isOpen: boolean) => {
    setOpenIds((prev) => {
      if (prev.has(id) === isOpen) return prev;
      const next = new Set(prev);
      if (isOpen) next.add(id);
      else next.delete(id);
      return next;
    });
  };

  return (
    <>
      <PageHero
        eyebrow="ANSWERS & POLICIES"
        title="Guest"
        accentWord="FAQs"
        description="Everything travelers ask about Kriday Villa in Jagatsukh, Manali — outdoor freshwater pool access, ₹3,000–₹7,500 suite tariffs, 12% GST math, winter heating, and 7-day free cancellation."
        image="/images/DSC_2498.jpg"
        crumbLabel="FAQs"
      />

      <section className="rooms-section">
        <div className="container">
          <div className="section-header-center" style={{ marginBottom: '2.5rem' }}>
            <span className="eyebrow">22 VERIFIED ANSWERS</span>
            <h2 className="section-heading" style={{ marginTop: '0.85rem' }}>
              Everything About <span className="accent">Kriday Villa</span>
            </h2>
            <p className="section-subcopy">
              Browse all {KRIDAY_FAQS.length} questions below or filter by topic. Direct rates,
              distance measurements, and seasonal notes reflect our verified Jagatsukh estate details.
            </p>
          </div>

          <div className="filter-pills" role="tablist" aria-label="Filter guest FAQs by topic">
            {FAQ_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                className={`filter-pill${activeCategory === category ? ' is-active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {category} ({countForCategory(category)})
              </button>
            ))}
          </div>

          <div
            style={{
              maxWidth: '920px',
              marginInline: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.9rem',
            }}
          >
            {visibleFaqs.map((faq) => (
              <details
                key={faq.id}
                className="faq-item"
                open={openIds.has(faq.id)}
                onToggle={(e) => handleToggle(faq.id, e.currentTarget.open)}
              >
                <summary className="faq-trigger">
                  <span>{faq.question}</span>
                  <ChevronDown size={17} aria-hidden="true" style={{ flexShrink: 0 }} />
                </summary>
                <div className="faq-answer">
                  <p style={{ margin: 0 }}>{faq.answer}</p>
                </div>
              </details>
            ))}
          </div>

          {/* Direct Concierge CTA Card */}
          <div
            className="luxury-card is-featured"
            style={{ maxWidth: '920px', marginInline: 'auto', marginTop: '3rem' }}
          >
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '1.5rem',
              }}
            >
              <div style={{ maxWidth: '520px' }}>
                <p className="room-tier" style={{ marginBottom: '0.3rem' }}>
                  24/7 JAGATSUKH VILLA HOST DESK
                </p>
                <h3
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.85rem',
                    fontWeight: 400,
                    margin: '0 0 0.5rem',
                  }}
                >
                  Still Have a Question for{' '}
                  <span style={{ color: 'var(--gold-bright)', fontStyle: 'italic' }}>
                    {PROPERTY_CONFIG.displayName}
                  </span>
                  ?
                </h3>
                <p style={{ margin: '0 0 0.85rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  Reach our on-site Manali concierge directly for Jain dining requests, Bhuntar SUV
                  pickups, Atal Tunnel excursions, or full 12-key buyout quotes.
                </p>
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '0.75rem 1.25rem',
                    fontSize: '0.82rem',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                    <Phone size={13} aria-hidden="true" style={{ color: 'var(--gold)' }} />
                    {PROPERTY_CONFIG.phone}
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                    <Mail size={13} aria-hidden="true" style={{ color: 'var(--gold)' }} />
                    {PROPERTY_CONFIG.email}
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                    <ShieldCheck size={13} aria-hidden="true" style={{ color: 'var(--gold)' }} />
                    7-day free cancellation
                  </span>
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem', alignItems: 'center' }}>
                <TransitionLink
                  to="/book"
                  className="btn-submit-gold"
                  style={{ width: 'auto', marginTop: 0, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
                >
                  RESERVE DIRECT <ArrowRight size={14} />
                </TransitionLink>
                <a
                  href={`https://wa.me/${PROPERTY_CONFIG.whatsappDigits}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline-gold"
                >
                  <MessageCircle size={15} /> WHATSAPP CONCIERGE <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
export default FaqPage;
