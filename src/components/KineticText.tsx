import { useGSAP } from '@gsap/react';
import { useRef, type ReactNode } from 'react';
import { ensureGsapRegistered, gsap, prefersReducedMotion, SplitText } from '../utils/gsapMotion';

ensureGsapRegistered();

interface KineticHeadlineProps {
  text: string;
  className?: string;
  delay?: number;
}

export function KineticHeadline({ text, className = '', delay = 0.08 }: KineticHeadlineProps) {
  const ref = useRef<HTMLHeadingElement | null>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || prefersReducedMotion()) return;

      const split = new SplitText(el, { type: 'chars' });
      gsap.from(split.chars, {
        opacity: 0,
        y: 26,
        rotateX: -38,
        duration: 0.72,
        stagger: 0.04,
        delay,
        ease: 'expo.out',
        clearProps: 'transform,opacity',
        onComplete: () => {
          split.revert();
        },
      });

      return () => {
        split.revert();
      };
    },
    { scope: ref }
  );

  return (
    <h1 ref={ref} className={className} style={{ perspective: '600px' }}>
      {text}
    </h1>
  );
}

interface MaskRevealTextProps {
  children: ReactNode;
  className?: string;
}

export function MaskRevealText({ children, className = '' }: MaskRevealTextProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const el = wrapRef.current;
      if (!el || prefersReducedMotion()) return;

      gsap.from(el, {
        clipPath: 'inset(0 0 100% 0)',
        y: 22,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        clearProps: 'clipPath,transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true,
        },
      });
    },
    { scope: wrapRef }
  );

  return (
    <div ref={wrapRef} className={className}>
      {children}
    </div>
  );
}

interface LuminanceQuoteProps {
  quote: string;
}

export function LuminanceQuote({ quote }: LuminanceQuoteProps) {
  const quoteRef = useRef<HTMLParagraphElement | null>(null);

  useGSAP(
    () => {
      const el = quoteRef.current;
      if (!el || prefersReducedMotion()) return;

      const split = new SplitText(el, { type: 'words' });
      gsap.fromTo(
        split.words,
        { opacity: 0.28 },
        {
          opacity: 1,
          stagger: 0.06,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top 84%',
            end: 'top 38%',
            scrub: 0.6,
          },
        }
      );

      return () => {
        split.revert();
      };
    },
    { scope: quoteRef }
  );

  return (
    <p ref={quoteRef} className="luminance-quote">
      {quote}
    </p>
  );
}

interface StatCounterProps {
  value: string;
  label: string;
}

export function StatCounter({ value, label }: StatCounterProps) {
  const numRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const el = numRef.current;
      if (!el || prefersReducedMotion()) return;

      const match = value.match(/^(\d+)(.*)$/);
      if (!match) return;

      const target = Number(match[1]);
      const suffix = match[2] ?? '';
      const start = target > 1000 ? target - 24 : 0;
      const state = { val: start };

      gsap.to(state, {
        val: target,
        duration: 1.15,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
          once: true,
        },
        onUpdate: () => {
          el.textContent = `${Math.round(state.val)}${suffix}`;
        },
      });
    },
    { scope: numRef, dependencies: [value] }
  );

  return (
    <div>
      <div ref={numRef} className="stat-value" style={{ fontVariantNumeric: 'tabular-nums' }}>
        {value}
      </div>
      <div className="stat-label">{label}</div>
    </div>
  );
}
