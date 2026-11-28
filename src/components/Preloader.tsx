import { useEffect, useState } from 'react';
import { PROPERTY_CONFIG } from '../data/retreatData';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [opening, setOpening] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      onComplete();
      return;
    }

    let frame = 0;
    const totalFrames = 38;
    const interval = window.setInterval(() => {
      frame += 1;
      const pct = Math.min(100, Math.round((frame / totalFrames) * 100));
      setProgress(pct);
      if (frame >= totalFrames) {
        window.clearInterval(interval);
        setOpening(true);
        window.setTimeout(onComplete, 1000);
      }
    }, 30);

    return () => window.clearInterval(interval);
  }, [onComplete]);

  const handleSkip = () => {
    setOpening(true);
    window.setTimeout(onComplete, 350);
  };

  return (
    <div
      className={`preloader${opening ? ' is-opening' : ''}`}
      role="status"
      aria-label={`Loading ${PROPERTY_CONFIG.displayName} boutique resort`}
    >
      <div className="preloader-panels" aria-hidden="true">
        <div className="preloader-panel preloader-panel--left">
          <div className="blueprint-frame">
            <span className="blueprint-rivet blueprint-rivet--tl" />
            <span className="blueprint-rivet blueprint-rivet--tr" />
            <span className="blueprint-rivet blueprint-rivet--bl" />
            <span className="blueprint-rivet blueprint-rivet--br" />
            <div className="blueprint-diamond" />
          </div>
          <div className="blueprint-frame">
            <span className="blueprint-rivet blueprint-rivet--tl" />
            <span className="blueprint-rivet blueprint-rivet--tr" />
            <span className="blueprint-rivet blueprint-rivet--bl" />
            <span className="blueprint-rivet blueprint-rivet--br" />
            <div className="blueprint-diamond" />
          </div>
        </div>
        <div className="preloader-panel preloader-panel--right">
          <div className="blueprint-frame">
            <span className="blueprint-rivet blueprint-rivet--tl" />
            <span className="blueprint-rivet blueprint-rivet--tr" />
            <span className="blueprint-rivet blueprint-rivet--bl" />
            <span className="blueprint-rivet blueprint-rivet--br" />
            <div className="blueprint-diamond" />
          </div>
          <div className="blueprint-frame">
            <span className="blueprint-rivet blueprint-rivet--tl" />
            <span className="blueprint-rivet blueprint-rivet--tr" />
            <span className="blueprint-rivet blueprint-rivet--bl" />
            <span className="blueprint-rivet blueprint-rivet--br" />
            <div className="blueprint-diamond" />
          </div>
        </div>
      </div>

      <div className="preloader-orb">
        <div className="preloader-orb-ring" aria-hidden="true" />
        <div className="preloader-orb-ring-inner" aria-hidden="true" />
        <div className="preloader-orb-label">
          {PROPERTY_CONFIG.brand}
          <span className="preloader-orb-percent">{progress}%</span>
        </div>
      </div>

      <button type="button" className="preloader-skip" onClick={handleSkip}>
        Enter Sanctuary
      </button>
    </div>
  );
}
