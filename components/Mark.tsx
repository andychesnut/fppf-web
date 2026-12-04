import { useId } from 'react';
import { MARK_ACCENT, MARK_GAP, MARK_LAYERS, MARK_SHAPE } from '@/lib/brand.ts';

// The rising-layers mountain. Ink follows the text colour; the gaps between layers use --mark-bg (white by default).
export function Mark({ size = 22 }: { size?: number }) {
  const id = 'mk' + useId().replace(/[^a-zA-Z0-9]/g, '');
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" focusable="false" style={{ flex: '0 0 auto' }}>
      <clipPath id={id}><path d={MARK_SHAPE} /></clipPath>
      <g clipPath={`url(#${id})`} stroke="var(--mark-bg, #fff)" strokeWidth={MARK_GAP} strokeLinejoin="round">
        {MARK_LAYERS.map((l) => (
          <path key={l.d} d={l.d} fill={l.fill === 'accent' ? MARK_ACCENT : 'currentColor'} fillOpacity={l.opacity} />
        ))}
      </g>
    </svg>
  );
}
