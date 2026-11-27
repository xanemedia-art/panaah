import { useEffect, useRef } from 'react';
import { isFinePointer, prefersReducedMotion } from '../utils/gsapMotion';

interface Particle {
  x: number;
  y: number;
  radius: number;
  vx: number;
  vy: number;
  alpha: number;
}

export function AtmosphereCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !isFinePointer()) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let isVisible = true;
    let isTabActive = !document.hidden;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const count = 28;
    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.clientWidth,
      y: Math.random() * canvas.clientHeight,
      radius: 0.9 + Math.random() * 1.9,
      vx: -0.15 + Math.random() * 0.3,
      vy: -0.25 - Math.random() * 0.35,
      alpha: 0.16 + Math.random() * 0.42,
    }));

    const renderFrame = () => {
      if (!isVisible || !isTabActive) {
        animId = 0;
        return;
      }

      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;

        if (p.y < -10) {
          p.y = h + 10;
          p.x = Math.random() * w;
        }
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(244, 200, 74, ${p.alpha})`;
        ctx.fill();
      }

      animId = window.requestAnimationFrame(renderFrame);
    };

    const syncLoop = () => {
      if (isVisible && isTabActive && animId === 0) {
        animId = window.requestAnimationFrame(renderFrame);
      } else if ((!isVisible || !isTabActive) && animId !== 0) {
        window.cancelAnimationFrame(animId);
        animId = 0;
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = Boolean(entry?.isIntersecting);
        syncLoop();
      },
      { threshold: 0.02 }
    );
    observer.observe(canvas);

    const onVisibility = () => {
      isTabActive = !document.hidden;
      syncLoop();
    };

    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    syncLoop();

    return () => {
      if (animId !== 0) window.cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-atmosphere-canvas" aria-hidden="true" />;
}
