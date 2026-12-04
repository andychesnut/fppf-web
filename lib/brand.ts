// The strata mark (chosen by the Principal 2026-12-04). One source for the header mark,
// the tab icon (app/icon.svg) and the share picture. Drawn on a 64 by 64 grid.
export const MARK_ACCENT = '#1d4ed8';
export const MARK_INK = '#15171a';
export const MARK_CIRCLE = { cx: 32, cy: 32, r: 26, ring: 27.5, ringWidth: 3 };
// Layers from top to bottom. 'accent' is the top layer, the rest are ink at the given opacity.
export const MARK_LAYERS: { d: string; fill: 'accent' | 'ink'; opacity: number }[] = [
  { d: 'M0 22 C18 18 44 26 64 21 L64 31 C42 36 20 28 0 32 Z', fill: 'accent', opacity: 1 },
  { d: 'M0 32 C20 28 42 36 64 31 L64 40 C46 45 18 38 0 41 Z', fill: 'ink', opacity: 0.35 },
  { d: 'M0 41 C18 38 46 45 64 40 L64 49 C44 53 20 47 0 50 Z', fill: 'ink', opacity: 0.65 },
  { d: 'M0 50 C20 47 44 53 64 49 L64 64 L0 64 Z', fill: 'ink', opacity: 1 },
];

// The whole mark as a standalone SVG string. bg is the colour behind it (used for the thin gaps between layers).
export function markSvg(opts: { ink?: string; accent?: string; bg?: string; plate?: boolean } = {}): string {
  const ink = opts.ink ?? MARK_INK, accent = opts.accent ?? MARK_ACCENT, bg = opts.bg ?? '#ffffff';
  const c = MARK_CIRCLE;
  const layers = MARK_LAYERS.map((l) => `<path d="${l.d}" fill="${l.fill === 'accent' ? accent : ink}"${l.opacity < 1 ? ` fill-opacity="${l.opacity}"` : ''}/>`).join('');
  const plate = opts.plate ? `<circle cx="${c.cx}" cy="${c.cy}" r="31" fill="${bg}"/>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${plate}<clipPath id="s"><circle cx="${c.cx}" cy="${c.cy}" r="${c.r}"/></clipPath><g clip-path="url(#s)" stroke="${bg}" stroke-width="3">${layers}</g><circle cx="${c.cx}" cy="${c.cy}" r="${c.ring}" fill="none" stroke="${ink}" stroke-width="${c.ringWidth}"/></svg>`;
}
