import { ChevronRight } from 'lucide-react';
import { ResponsiveImage } from './ResponsiveImage';
import { TransitionLink } from './TransitionLink';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  accentWord?: string;
  description: string;
  image: string;
  crumbLabel: string;
}

export function PageHero({
  eyebrow,
  title,
  accentWord,
  description,
  image,
  crumbLabel,
}: PageHeroProps) {
  return (
    <section className="page-hero" aria-label={title}>
      <div className="page-hero-bg" aria-hidden="true">
        <ResponsiveImage src={image} alt="" priority sizes="100vw" />
      </div>
      <div className="page-hero-scrim" aria-hidden="true" />

      <div className="container page-hero-inner">
        <nav className="breadcrumb-row" aria-label="Breadcrumb">
          <TransitionLink to="/">HOME</TransitionLink>
          <ChevronRight size={12} aria-hidden="true" />
          <span>{crumbLabel}</span>
        </nav>

        <div style={{ marginBottom: '0.65rem' }}>
          <span className="eyebrow">{eyebrow}</span>
        </div>

        <h1 className="page-hero-title">
          {title} {accentWord && <span style={{ color: 'var(--gold-bright)', fontStyle: 'italic' }}>{accentWord}</span>}
        </h1>
        <p className="page-hero-desc">{description}</p>
      </div>
    </section>
  );
}
