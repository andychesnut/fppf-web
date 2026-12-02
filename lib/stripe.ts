// Stripe helpers. Server only. No SDK: two REST calls and one signature check.
// Checkout is closed unless the owner sets PAID_CHECKOUT_ENABLED=true in Vercel.
import { createHmac, timingSafeEqual } from 'node:crypto';

export type KeyMode = 'none' | 'test' | 'live';

// Reads only the public prefix of the key, never the key itself.
export function keyMode(key?: string | null): KeyMode {
  if (!key) return 'none';
  if (/^(sk|rk)_live_/.test(key)) return 'live';
  if (/^(sk|rk)_test_/.test(key)) return 'test';
  return 'none';
}

export function checkoutOpen(env: Record<string, string | undefined>): { ok: true } | { ok: false; reason: 'flag' | 'key' } {
  if (env.PAID_CHECKOUT_ENABLED !== 'true') return { ok: false, reason: 'flag' };
  if (keyMode(env.STRIPE_SECRET_KEY) === 'none') return { ok: false, reason: 'key' };
  return { ok: true };
}

// One-time payment only. A recurring plan waits for counsel (legal memo R11).
export function checkoutParams(o: { site: string; amountUsd: number; priceId?: string | null; name: string }): URLSearchParams {
  const p = new URLSearchParams();
  p.set('mode', 'payment');
  p.set('customer_creation', 'always');
  p.set('success_url', o.site + '/checkout/success');
  p.set('cancel_url', o.site + '/checkout/cancel');
  p.set('line_items[0][quantity]', '1');
  if (o.priceId) p.set('line_items[0][price]', o.priceId);
  else {
    p.set('line_items[0][price_data][currency]', 'usd');
    p.set('line_items[0][price_data][unit_amount]', String(Math.round(o.amountUsd * 100)));
    p.set('line_items[0][price_data][product_data][name]', o.name);
  }
  return p;
}

// Stripe-Signature: "t=<unix seconds>,v1=<hex hmac of `${t}.${body}`>". Rejects stale or altered events.
export function verifySignature(body: string, header: string | null, secret: string | undefined, nowSec: number, toleranceSec = 300): boolean {
  if (!header || !secret) return false;
  let t = '';
  const sigs: string[] = [];
  for (const part of header.split(',')) {
    const i = part.indexOf('=');
    if (i < 0) continue;
    const k = part.slice(0, i).trim();
    const v = part.slice(i + 1).trim();
    if (k === 't') t = v;
    if (k === 'v1') sigs.push(v);
  }
  if (!/^\d+$/.test(t) || !sigs.length) return false;
  if (Math.abs(nowSec - Number(t)) > toleranceSec) return false;
  const want = Buffer.from(createHmac('sha256', secret).update(t + '.' + body, 'utf8').digest('hex'), 'utf8');
  return sigs.some((s) => { const got = Buffer.from(s, 'utf8'); return got.length === want.length && timingSafeEqual(got, want); });
}

export function sign(body: string, secret: string, t: number): string {
  return 't=' + t + ',v1=' + createHmac('sha256', secret).update(t + '.' + body, 'utf8').digest('hex');
}
