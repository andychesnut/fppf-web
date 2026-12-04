'use client';
import { useState } from 'react';
import { track } from '@/lib/client.ts';
import { periodLabel, type FlowChart as Chart } from '@/lib/spending.ts';
import { MARK_LINE, MARK_LINES, MARK_OUTLINE, MARK_SHAPE, MARK_SUMMIT_Y } from '@/lib/brand.ts';
import { BRAND } from '@/lib/site.ts';

const pct = (x: number) => Math.round(x * 100) + '%';
const COLORS = ['#1D4ED8', '#0F766E', '#7C3AED', '#B45309', '#BE185D', '#475569', '#94A3B8'];

type Row = { label: string; share: number; color: string };

function rowsOf(c: Extract<Chart, { ok: true }>): Row[] {
  const rows = c.parts.map((p, i) => ({ label: p.name, share: p.share, color: COLORS[i % COLORS.length] }));
  if (c.leftover > 0) rows.push({ label: 'Left over', share: c.leftover, color: '#15803D' });
  return rows;
}

// Left bar is the income (100 percent). Bands run to each place it went. Shares of income only, no dollar amounts.
function layout(rows: Row[], h: number, gap: number, shortfall: number) {
  const total = rows.reduce((a, r) => a + r.share, 0) + shortfall;
  const usable = h - gap * (rows.length - 1);
  let yl = 0, yr = 0;
  return rows.map((r) => {
    const t = (r.share / total) * usable;
    const o = { ...r, y0: yl, y1: yl + t, ry0: yr, ry1: yr + t };
    yl += (r.share / total) * h; yr += t + gap;
    return o;
  });
}

// Label positions: start at each band's middle, then push down so labels never overlap, and pull back up if the last one runs off the bottom.
function labelYs(mids: number[], minGap: number, max: number): number[] {
  const ys = [...mids];
  for (let i = 1; i < ys.length; i++) ys[i] = Math.max(ys[i], ys[i - 1] + minGap);
  const over = ys.length ? ys[ys.length - 1] - max : 0;
  if (over > 0) for (let i = ys.length - 1; i >= 0; i--) { ys[i] = Math.min(ys[i], max - (ys.length - 1 - i) * minGap); }
  return ys;
}

export function FlowChart({ chart }: { chart: Chart }) {
  const [msg, setMsg] = useState('');
  if (!chart.ok) return <p className="a-help">{chart.reason}</p>;
  const rows = rowsOf(chart);
  const W = 640, H = 320, GAP = 8, LX = 110, RX = 380;
  const lay = layout(rows, H, GAP, 0);
  const svgY = labelYs(lay.map((r) => (r.ry0 + r.ry1) / 2), 17, H - 4);
  const totalLeft = rows.reduce((a, r) => a + r.share, 0);
  const year = chart.to.slice(0, 4), period = periodLabel(chart.from, chart.to), full = period === year;

  function share() {
    const c = document.createElement('canvas');
    c.width = 1080; c.height = 1080;
    const g = c.getContext('2d');
    if (!g) return;
    g.fillStyle = '#0F172A'; g.fillRect(0, 0, 1080, 1080);
    g.fillStyle = '#fff'; g.font = '700 54px Arial, sans-serif'; g.fillText('My ' + year + ' in money', 60, 100);
    g.fillStyle = '#94A3B8'; g.font = '30px Arial, sans-serif'; g.fillText('Where my pay went' + (full ? '' : ', ' + period) + '. Shares, no amounts.', 60, 148);
    const top = 200, hh = 720, gap = 14, L = 60, R = 520, bw = 40;
    const l = layout(rows, hh, gap, 0);
    g.fillStyle = '#fff'; g.fillRect(L, top, bw, hh);
    const ly = labelYs(l.map((r) => (r.ry0 + r.ry1) / 2), 44, hh - 10);
    l.forEach((r, i) => {
      g.fillStyle = r.color + '55';
      g.beginPath(); g.moveTo(L + bw, top + r.y0); g.bezierCurveTo(300, top + r.y0, 280, top + r.ry0, R, top + r.ry0);
      g.lineTo(R, top + r.ry1); g.bezierCurveTo(280, top + r.ry1, 300, top + r.y1, L + bw, top + r.y1); g.closePath(); g.fill();
      g.fillStyle = r.color; g.fillRect(R, top + r.ry0, bw, Math.max(2, r.ry1 - r.ry0));
      g.fillStyle = '#fff'; g.font = '34px Arial, sans-serif';
      g.fillText(pct(r.share) + '  ' + r.label, R + bw + 24, top + ly[i] + 12);
    });
    drawMark(g, 60, 990, 56, '#0F172A');
    g.fillStyle = '#fff'; g.font = '600 32px Georgia, serif'; g.fillText(BRAND, 132, 1020);
    g.fillStyle = '#94A3B8'; g.font = '26px Arial, sans-serif'; g.fillText('Make yours at firstprinciplesmoney.com', 132, 1054);
    c.toBlob((b) => {
      if (!b) return;
      const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'my-' + year + '-in-money.png'; a.click();
      setMsg('Saved to your device. Merchant names are in the picture; edit them out before posting if you like.');
      track('flow_share');
    });
  }

  return (
    <div className="a-card">
      <div className="a-cardhead"><h2>Your {year} in money</h2></div>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={'Flow of income: ' + rows.map((r) => pct(r.share) + ' ' + r.label).join(', ')} style={{ width: '100%', height: 'auto' }}>
        <rect x={LX - 20} y={0} width={20} height={H} fill="#0F172A" />
        {lay.map((r, i) => (
          <g key={r.label}>
            <path d={`M${LX} ${r.y0} C${(LX + RX) / 2} ${r.y0} ${(LX + RX) / 2} ${r.ry0} ${RX} ${r.ry0} L${RX} ${r.ry1} C${(LX + RX) / 2} ${r.ry1} ${(LX + RX) / 2} ${r.y1} ${LX} ${r.y1} Z`} fill={r.color} opacity={0.35} />
            <rect x={RX} y={r.ry0} width={14} height={Math.max(2, r.ry1 - r.ry0)} fill={r.color} />
            <text x={RX + 24} y={svgY[i] + 5} fontSize={15} fill="currentColor">{pct(r.share)} {r.label}</text>
          </g>
        ))}
        <text x={LX - 28} y={H / 2} fontSize={15} textAnchor="end" fill="currentColor">Income</text>
      </svg>
      {chart.shortfall > 0 ? <p className="a-help">Spending in this file was about {pct(chart.shortfall)} more than the income in it, so there is no left-over band. The bands above add to {pct(totalLeft)} of income.</p> : null}
      <p className="a-help">Where your pay went{full ? ' in ' + year : ', ' + period}. Bands are shares of the income in those months; anything in the file from before {year} is left out of this chart. Moves between your own accounts and card payments are left out too.</p>
      <button type="button" className="a-btn" onClick={share}>Save a picture to share</button>
      {msg ? <p className="a-help" role="status">{msg}</p> : null}
    </div>
  );
}

// The Topo Money mark on the dark share picture: white lines, a lighter blue at the summit so it shows on navy.
function drawMark(g: CanvasRenderingContext2D, x: number, y: number, size: number, _bg: string) {
  const k = size / 64;
  g.save(); g.translate(x, y); g.scale(k, k);
  g.lineCap = 'round'; g.lineJoin = 'round';
  g.save(); g.clip(new Path2D(MARK_SHAPE));
  for (const d of MARK_LINES) { g.strokeStyle = '#ffffff'; g.lineWidth = MARK_LINE; g.stroke(new Path2D(d)); }
  g.beginPath(); g.rect(0, 0, 64, MARK_SUMMIT_Y); g.clip();
  for (const d of MARK_LINES) { g.strokeStyle = '#7c9cff'; g.lineWidth = MARK_LINE * 1.15; g.stroke(new Path2D(d)); }
  g.restore();
  g.strokeStyle = '#ffffff'; g.lineWidth = MARK_OUTLINE; g.stroke(new Path2D(MARK_SHAPE));
  g.restore();
}
