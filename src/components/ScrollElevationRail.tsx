import { useEffect, useState } from 'react';
import { PROPERTY_CONFIG } from '../data/retreatData';

export function ScrollElevationRail() {
  const [fallbackScale, setFallbackScale] = useState<number | null>(null);

  useEffect(() => {
    const supportsScrollTimeline =
      typeof CSS !== 'undefined' &&
      CSS.supports('(animation-timeline: scroll()) and (animation-range: 0% 100%)');
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (supportsScrollTimeline || prefersReduced) return;

    const handleScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const pct = scrollable > 0 ? Math.min(1, Math.max(0.05, window.scrollY / scrollable)) : 1;
      setFallbackScale(pct);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <aside className="scroll-rail" aria-hidden="true">
      <span className="scroll-rail-elev">{PROPERTY_CONFIG.elevationDisplay}</span>
      <div className="scroll-rail-track">
        <div
          className="scroll-rail-fill"
          style={fallbackScale !== null ? { transform: `scaleY(${fallbackScale})` } : undefined}
        />
      </div>
    </aside>
  );
}
