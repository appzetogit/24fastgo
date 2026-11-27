import { BAR_PATH, MARK_BOX, ROAD_PATH, TILE } from './geometry';

/**
 * The F mark as two jointed parts, `bar` and `road`, each in its own group so
 * they can be animated separately. At rest it is exactly the logo's pose; any
 * animation must return the parts to `transform: none`.
 *
 * tone
 *   'dark'  (default) yellow bar, white road - for navy surfaces
 *   'light' yellow bar, navy road - for paper/white surfaces, where a white
 *           road would vanish
 * tile     draws the navy rounded tile behind the mark (the app icon)
 *
 * Decorative by default. Pass `title` when the mark stands alone and is the
 * only thing naming the brand.
 */
export default function BrandMark({
  tone = 'dark',
  tile = false,
  title,
  className = '',
  size,
  ...rest
}) {
  const viewBox = tile
    ? `0 0 ${TILE.size} ${TILE.size}`
    : `${MARK_BOX.x} ${MARK_BOX.y} ${MARK_BOX.w} ${MARK_BOX.h}`;
  const roadFill = tone === 'light' && !tile ? 'var(--fg-navy, #0A263C)' : 'var(--fg-white, #FFFFFF)';
  const labelled = Boolean(title);

  return (
    <svg
      viewBox={viewBox}
      className={`fg-mark ${className}`.trim()}
      width={size}
      height={size}
      role={labelled ? 'img' : undefined}
      aria-label={labelled ? title : undefined}
      aria-hidden={labelled ? undefined : 'true'}
      focusable="false"
      {...rest}
    >
      {tile && (
        <rect width={TILE.size} height={TILE.size} rx={TILE.radius} fill="var(--fg-navy, #0A263C)" />
      )}
      <g className="fg-mark__road" data-part="road">
        <path d={ROAD_PATH} fill={roadFill} />
      </g>
      <g className="fg-mark__bar" data-part="bar">
        <path d={BAR_PATH} fill="var(--fg-yellow, #FBDE2B)" />
      </g>
    </svg>
  );
}
