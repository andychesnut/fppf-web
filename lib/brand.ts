// The rising-layers mountain (S3), chosen by the Principal 2026-12-04, replacing the strata circle.
// Read bottom to top: foundation (ink), stacking (grey), growth (blue). One source for the header mark,
// the tab icon (app/icon.svg) and the share picture. Drawn on a 64 by 64 grid.
export const MARK_ACCENT = '#1d4ed8';
export const MARK_INK = '#15171a';
export const MARK_SHAPE = 'M4 56 L20 32 L27 38 L41 10 L60 56 Z';
export const MARK_GAP = 3; // width of the thin gap between layers, drawn in the background colour
// Layers from top to bottom. 'accent' is growth; the rest are ink at the given opacity.
export const MARK_LAYERS: { d: string; fill: 'accent' | 'ink'; opacity: number }[] = [
  { d: 'M0 -2 L64 -2 L64 22 L0 36 Z', fill: 'accent', opacity: 1 },
  { d: 'M0 36 L64 22 L64 38 L0 50 Z', fill: 'ink', opacity: 0.5 },
  { d: 'M0 50 L64 38 L64 66 L0 66 Z', fill: 'ink', opacity: 1 },
];

// The whole mark as a standalone SVG string. bg is the colour behind it (used for the gaps between layers).
export function markSvg(opts: { ink?: string; accent?: string; bg?: string; plate?: boolean } = {}): string {
  const ink = opts.ink ?? MARK_INK, accent = opts.accent ?? MARK_ACCENT, bg = opts.bg ?? '#ffffff';
  const layers = MARK_LAYERS.map((l) => `<path d="${l.d}" fill="${l.fill === 'accent' ? accent : ink}"${l.opacity < 1 ? ` fill-opacity="${l.opacity}"` : ''}/>`).join('');
  const plate = opts.plate ? `<rect width="64" height="64" rx="14" fill="${bg}"/>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${plate}<clipPath id="s"><path d="${MARK_SHAPE}"/></clipPath><g clip-path="url(#s)" stroke="${bg}" stroke-width="${MARK_GAP}" stroke-linejoin="round">${layers}</g></svg>`;
}
