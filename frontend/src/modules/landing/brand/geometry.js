/**
 * The 24FastGo mark, redrawn from public/24fastgo-logo.jpg (297px tile).
 *
 * Traced edge by edge from the pixels, the mark turned out to be built on one
 * module: both strokes are 64 units thick, both right ends are cut at the same
 * forward slant (13 units over 64, about 11.5 degrees), and every curve is a
 * circle -
 *
 *   bar   the yellow top stroke. Its lower-left corner is a quarter circle with
 *         a radius equal to the stroke (64), centred on (126, 68).
 *   road  the white lower stroke. A quarter ring around (158, 243), outer
 *         radius 97 and inner 33 (97 - 64), with a straight arm to the right.
 *         It reads as a road taking a bend, which is what the site is built on.
 *
 * The public SVG files in public/brand/ use these same numbers; change them
 * together.
 */

export const TILE = { size: 297, radius: 50 };

/// Stroke thickness and the slant of every right-hand cut.
export const MODULE = 64;
export const SLANT_RUN = 13;
export const SLANT_DEG = (Math.atan(SLANT_RUN / MODULE) * 180) / Math.PI; // ~11.5

export const BAR_PATH = 'M62 68H247L234 132H126A64 64 0 0 1 62 68Z';
export const ROAD_PATH = 'M158 146H231L218 210H158A33 33 0 0 0 125 243H61A97 97 0 0 1 158 146Z';

/// Pivots for animating the parts. The road swings about its own bend; the bar
/// slides along its length, so its pivot is the curved end it grows from.
export const ROAD_PIVOT = { x: 158, y: 243 };
export const BAR_PIVOT = { x: 62, y: 100 };

/// The mark's own box inside the tile, for the tile-less version.
export const MARK_BOX = { x: 61, y: 68, w: 186, h: 175 };

export const COLORS = {
  navy: '#0A263C',
  yellow: '#FBDE2B',
  white: '#FFFFFF',
};
