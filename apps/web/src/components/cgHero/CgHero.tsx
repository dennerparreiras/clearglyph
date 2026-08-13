import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

import './CgHero.scss';

/**
 * Product introduction with semantic copy and decorative brand artwork.
 *
 * @returns The single page heading, concise product promise, and trust signals.
 */
export function CgHero(): ReactNode {
  const { t } = useTranslation();
  return (
    <section className="cg-hero" aria-labelledby="cg-hero-title">
      <div className="cg-hero__copy">
        <p className="cg-hero__eyebrow">{t('hero.eyebrow')}</p>
        <h1 id="cg-hero-title">{t('hero.title')}</h1>
        <p className="cg-hero__description">{t('hero.description')}</p>
        <ul className="cg-hero__signals" aria-label={t('hero.trustLabel')}>
          <li>{t('hero.local')}</li>
          <li>{t('hero.exact')}</li>
          <li>{t('hero.private')}</li>
        </ul>
      </div>
      <picture className="cg-hero__art" aria-hidden="true">
        <source srcSet="/brand/clearglyph-hero-960.avif" type="image/avif" />
        <img
          src="/brand/clearglyph-hero-960.webp"
          width="960"
          height="640"
          alt=""
          fetchPriority="high"
        />
      </picture>
    </section>
  );
}
