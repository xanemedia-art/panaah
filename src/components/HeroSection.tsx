import { useGSAP } from '@gsap/react';
import { ArrowRight, MapPin, Sun } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { HERO_SLIDES, PROPERTY_CONFIG } from '../data/retreatData';
import {
  ensureGsapRegistered,
  gsap,
  isFinePointer,
  prefersReducedMotion,
} from '../utils/gsapMotion';
import { AtmosphereCanvas } from './AtmosphereCanvas';
import { KineticHeadline } from './KineticText';
import { ResponsiveImage } from './ResponsiveImage';

ensureGsapRegistered();

interface HeroSectionProps {
  onReserveClick: () => void;
}

export function HeroSection({ onReserveClick }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const slidesWrapRef = useRef<HTMLDivElement | null>(null);
  const centerRef = useRef<HTMLDivElement | null>(null);
  const ctaRef = useRef<HTMLButtonElement | null>(null);

  const [activeSlide, setActiveSlide] = useState(0);
  const [prevSlide, setPrevSlide] = useState(0);
  const [hasTransitioned, setHasTransitioned] = useState(false);

  const nextSlide = useCallback(() => {
    setHasTransitioned(true);
    setActiveSlide((current) => {
      setPrevSlide(current);
      return (current + 1) % HERO_SLIDES.length;
    });
  }, []);

  // Auto-rotation silently pauses on hover, focus, offscreen, hidden tab, or reduced motion
  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl) return;

    const reducedMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer: number | undefined;
    let isOnScreen = true;
    let isHoveredOrFocused = false;

    const stop = () => {
      if (timer !== undefined) {
        window.clearInterval(timer);
        timer = undefined;
      }
    };

    const sync = () => {
      stop();
      if (!reducedMQ.matches && !document.hidden && isOnScreen && !isHoveredOrFocused) {
        timer = window.setInterval(nextSlide, 5800);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isOnScreen = Boolean(entry?.isIntersecting);
        sync();
      },
      { threshold: 0.15 }
    );
    observer.observe(heroEl);

    const onEnter = () => {
      isHoveredOrFocused = true;
      stop();
    };
    const onLeave = () => {
      isHoveredOrFocused = false;
      sync();
    };
    const onVisibility = () => (document.hidden ? stop() : sync());

    heroEl.addEventListener('pointerenter', onEnter);
    heroEl.addEventListener('pointerleave', onLeave);
    heroEl.addEventListener('focusin', onEnter);
    heroEl.addEventListener('focusout', onLeave);
    document.addEventListener('visibilitychange', onVisibility);
    reducedMQ.addEventListener('change', sync);

    sync();

    return () => {
      stop();
      observer.disconnect();
      heroEl.removeEventListener('pointerenter', onEnter);
      heroEl.removeEventListener('pointerleave', onLeave);
      heroEl.removeEventListener('focusin', onEnter);
      heroEl.removeEventListener('focusout', onLeave);
      document.removeEventListener('visibilitychange', onVisibility);
      reducedMQ.removeEventListener('change', sync);
    };
  }, [nextSlide]);

  // GSAP Multi-Layer Scroll Parallax + Magnetic CTA (fine pointer + reduced-motion safe)
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const heroEl = heroRef.current;
      const slidesEl = slidesWrapRef.current;
      const centerEl = centerRef.current;
      if (!heroEl || !slidesEl || !centerEl) return;

      gsap.to(slidesEl, {
        yPercent: 12,
        scale: 1.07,
        ease: 'none',
        scrollTrigger: {
          trigger: heroEl,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        },
      });

      gsap.to(centerEl, {
        yPercent: -14,
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: heroEl,
          start: 'top top',
          end: 'bottom 25%',
          scrub: 0.5,
        },
      });

      const cta = ctaRef.current;
      if (cta && isFinePointer()) {
        const xTo = gsap.quickTo(cta, 'x', { duration: 0.35, ease: 'power3.out' });
        const yTo = gsap.quickTo(cta, 'y', { duration: 0.35, ease: 'power3.out' });

        const onMove = (e: PointerEvent) => {
          const r = cta.getBoundingClientRect();
          xTo((e.clientX - r.left - r.width / 2) * 0.2);
          yTo((e.clientY - r.top - r.height / 2) * 0.2);
        };
        const onReset = () => {
          xTo(0);
          yTo(0);
        };

        cta.addEventListener('pointermove', onMove);
        cta.addEventListener('pointerleave', onReset);

        return () => {
          cta.removeEventListener('pointermove', onMove);
          cta.removeEventListener('pointerleave', onReset);
        };
      }
    },
    { scope: heroRef }
  );

  const selectSlide = (index: number) => {
    if (index === activeSlide) return;
    setHasTransitioned(true);
    setPrevSlide(activeSlide);
    setActiveSlide(index);
  };

  return (
    <section ref={heroRef} id="home" className="hero" aria-label={`Welcome to ${PROPERTY_CONFIG.displayName}`}>
      <div ref={slidesWrapRef} className="hero-slides" aria-hidden="true">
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
              <ResponsiveImage src={slide.src} alt={slide.alt} priority={idx === 0} sizes="100vw" />
            </div>
          );
        })}
      </div>

      <AtmosphereCanvas />
      <div className="hero-volumetric-glow" aria-hidden="true" />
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

      <div ref={centerRef} className="hero-center">
        <p className="hero-eyebrow">THE SANCTUARY AWAITS</p>
        <KineticHeadline text={PROPERTY_CONFIG.brand} className="hero-title" />
        <p className="hero-subtitle">{PROPERTY_CONFIG.subtitle}</p>

        <button ref={ctaRef} type="button" className="hero-cta-pill" onClick={onReserveClick}>
          <span className="hero-cta-orb" aria-hidden="true">
            <ArrowRight size={16} />
          </span>
          <span className="hero-cta-text">
            <span className="hero-cta-title">RESERVE A STAY</span>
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
