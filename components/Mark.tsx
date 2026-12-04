import { useId } from 'react';
import { MARK_ACCENT, MARK_LINE, MARK_LINES, MARK_OUTLINE, MARK_SHAPE, MARK_SUMMIT_Y } from '@/lib/brand.ts';

// The Topo Money mark: two peaks, four rising contour lines, blue near the higher summit. Ink follows the text colour.
export function Mark({ size = 22 }: { size?: number }) {
  const id = 'mk' + useId().replace(/[^a-zA-Z0-9]/g, '');
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" focusable="false" style={{ flex: '0 0 auto' }}>
      <clipPath id={id}><path d={MARK_SHAPE} /></clipPath>
      <clipPath id={id + 't'}><rect width={64} height={MARK_SUMMIT_Y} /></clipPath>
      <g clipPath={`url(#${id})`} fill="none" strokeLinecap="round">
        {MARK_LINES.map((d) => <path key={d} d={d} stroke="currentColor" strokeWidth={MARK_LINE} />)}
        <g clipPath={`url(#${id}t)`}>
          {MARK_LINES.map((d) => <path key={d} d={d} stroke={MARK_ACCENT} strokeWidth={MARK_LINE * 1.15} />)}
        </g>
      </g>
      <path d={MARK_SHAPE} fill="none" stroke="currentColor" strokeWidth={MARK_OUTLINE} strokeLinejoin="round" />
    </svg>
  );
}
