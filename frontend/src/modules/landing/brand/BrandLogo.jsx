import BrandMark from './BrandMark';
import { useLanding } from '../landingContentContext';

/**
 * Mark + wordmark, as one link-able unit.
 *
 * variant
 *   'compact'  bare mark + one-line wordmark - the header
 *   'full'     tiled mark + wordmark + tagline - the footer and anywhere the
 *              brand introduces itself
 * tone       'dark' on navy (default), 'light' on paper
 *
 * The wordmark is live text from the CMS (`brand.wordmarkPrimary/Secondary`,
 * `brand.tagline`), so it stays editable and is read out by screen readers;
 * the mark itself is decorative.
 *
 * If an admin has set a logo under Website Content, that image replaces the
 * drawn mark. The General Settings logo does not: it is the apps' raster copy
 * of this same mark, and on the site the vector version is the one to show.
 */
export default function BrandLogo({ variant = 'compact', tone = 'dark', className = '' }) {
  const { brand = {} } = useLanding();
  const primary = brand.wordmarkPrimary || '24';
  const secondary = brand.wordmarkSecondary || 'FastGo';
  const full = variant === 'full';

  return (
    <span className={`fg-logo fg-logo--${variant} fg-logo--${tone} ${className}`.trim()}>
      {brand.logoOverride ? (
        <img src={brand.logoOverride} alt="" className="fg-logo__img" />
      ) : (
        <BrandMark tone={tone} tile={full} className="fg-logo__mark" />
      )}
      <span className="fg-logo__text">
        <span className="fg-logo__word">
          <span className="fg-logo__primary">{primary}</span>
          <span className="fg-logo__secondary">{secondary}</span>
        </span>
        {full && brand.tagline && <span className="fg-logo__tagline">{brand.tagline}</span>}
      </span>
    </span>
  );
}
