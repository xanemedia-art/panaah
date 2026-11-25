import { useEffect, useState } from 'react';
import { ArrowRight, MapPin, Sun } from 'lucide-react';
import { HERO_SLIDES, PROPERTY_CONFIG } from '../data/retreatData';

interface HeroSectionProps {
  onReserveClick: () => void;
}

export function HeroSection({ onReserveClick }: HeroSectionProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [prevSlide, setPrevSlide] = useState(0);
  const [hasTransitioned, setHasTransitioned] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setHasTransitioned(true);
      setActiveSlide((current) => {
        setPrevSlide(current);
        return (current + 1) % HERO_SLIDES.length;
      });
    }, 6200);

    return () => window.clearInterval(timer);
  }, []);

  const selectSlide = (index: number) => {
    if (index === activeSlide) return;
    setHasTransitioned(true);
    setPrevSlide(activeSlide);
    setActiveSlide(index);
  };

  return (
    <section id="home" className="hero" aria-label="Welcome to Panaah">
      <div className="hero-slides" aria-hidden="true">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeSlide;
          const isBase = idx === prevSlide && idx !== activeSlide;
          const className = [
            'hero-slide',
            isBase ? 'is-base' : '',
            isActive ? (hasTransitioned ? 'is-revealing' : 'is-active') : '',
          ]
            .filter(Boolean)
            .join(' ');

          return (
            <div key={slide.src} className={className}>
              <img src={slide.src} alt={slide.alt} fetchPriority={idx === 0 ? 'high' : 'auto'} />
            </div>
          );
        })}
      </div>

      <div className="hero-mist" aria-hidden="true" />
      <div className="hero-scrim" aria-hidden="true" />

      <span className="hero-corner hero-corner--tl" aria-hidden="true" />
      <span className="hero-corner hero-corner--tr" aria-hidden="true" />
      <span className="hero-corner hero-corner--bl" aria-hidden="true" />
      <span className="hero-corner hero-corner--br" aria-hidden="true" />

      <div className="hero-hud">
        <div className="hud-item">
          <MapPin size={14} />
          <div>
            {PROPERTY_CONFIG.locationShort}
            <span className="hud-sub">{PROPERTY_CONFIG.coordinatesDisplay}</span>
          </div>
        </div>

        <div className="hud-item" style={{ textAlign: 'right' }}>
          <div>
            CRISP &amp; CLEAR
            <span className="hud-sub">{PROPERTY_CONFIG.elevationDisplay}</span>
          </div>
          <Sun size={14} />
        </div>
      </div>

      <div className="hero-center">
        <p className="hero-eyebrow">THE SANCTUARY AWAITS</p>
        <h1 className="hero-title">PANAAH</h1>
        <p className="hero-subtitle">{PROPERTY_CONFIG.subtitle}</p>

        <button type="button" className="hero-cta-pill" onClick={onReserveClick}>
          <span className="hero-cta-orb" aria-hidden="true">
            <ArrowRight size={16} />
          </span>
          <span className="hero-cta-text">
            <span className="hero-cta-title">RESERVE A VILLA</span>
            <span className="hero-cta-sub">CHECK AVAILABILITY</span>
          </span>
        </button>
      </div>

      <a href="#home-story" className="hero-scroll-indicator" aria-label="Scroll to Our Story">
        <span className="hero-scroll-text">SCROLL</span>
        <span className="hero-scroll-line" aria-hidden="true" />
      </a>

      <div className="hero-scene-tag" aria-live="polite">
        {HERO_SLIDES[activeSlide].code}
      </div>

      <div className="hero-dots" role="tablist" aria-label="Hero showcase scenes">
        {HERO_SLIDES.map((slide, idx) => (
          <button
            key={slide.src}
            type="button"
            role="tab"
            aria-selected={idx === activeSlide}
            aria-label={`View scene ${idx + 1}`}
            className={`hero-dot${idx === activeSlide ? ' is-active' : ''}`}
            onClick={() => selectSlide(idx)}
          />
        ))}
      </div>
    </section>
  );
}
