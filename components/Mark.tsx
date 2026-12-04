import { useId } from 'react';
import { MARK_ACCENT, MARK_CIRCLE, MARK_LAYERS } from '@/lib/brand.ts';

// The strata mark. Ink follows the text colour; the gaps between layers use --mark-bg (white by default).
export function Mark({ size = 22 }: { size?: number }) {
  const id = 'mk' + useId().replace(/[^a-zA-Z0-9]/g, '');
  const c = MARK_CIRCLE;
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" focusable="false" style={{ flex: '0 0 auto' }}>
      <clipPath id={id}><circle cx={c.cx} cy={c.cy} r={c.r} /></clipPath>
      <g clipPath={`url(#${id})`} stroke="var(--mark-bg, #fff)" strokeWidth={3}>
        {MARK_LAYERS.map((l) => (
          <path key={l.d} d={l.d} fill={l.fill === 'accent' ? MARK_ACCENT : 'currentColor'} fillOpacity={l.opacity} />
        ))}
      </g>
      <circle cx={c.cx} cy={c.cy} r={c.ring} fill="none" stroke="currentColor" strokeWidth={c.ringWidth} />
    </svg>
  );
}
