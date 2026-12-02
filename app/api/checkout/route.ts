import { OFFER_PRICE } from '@/lib/waitlist.ts';
import { siteUrl } from '@/lib/site.ts';
import { checkoutOpen, checkoutParams } from '@/lib/stripe.ts';

export const dynamic = 'force-dynamic';

// Starts a Stripe-hosted checkout for the one-time price. Card details never touch this site.
// Closed unless the owner has set PAID_CHECKOUT_ENABLED=true.
export async function POST(req: Request) {
  let body: { adult?: unknown };
  try { body = await req.json(); } catch { return Response.json({ ok: false, error: 'bad request' }, { status: 400 }); }
  const open = checkoutOpen(process.env);
  if (!open.ok) return Response.json({ ok: false, error: 'Checkout is not open yet. Nothing was charged.' }, { status: 503 });
  if (body.adult !== true) return Response.json({ ok: false, error: 'You must be 18 or older.' }, { status: 400 });
  try {
    const r = await fetch('https://api.stripe.com/v1/checkout/sessions', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + process.env.STRIPE_SECRET_KEY, 'Content-Type': 'application/x-www-form-urlencoded' },
      body: checkoutParams({ site: siteUrl(), amountUsd: OFFER_PRICE, priceId: process.env.STRIPE_PRICE_ID || null, name: 'The monthly money and mind review' }),
      signal: AbortSignal.timeout(15000),
    });
    const j = await r.json().catch(() => null) as { url?: string; error?: { type?: string; code?: string } } | null;
    if (!r.ok || !j?.url) {
      // Log the kind of failure, never the key or the response body.
      console.error('checkout: stripe refused', r.status, j?.error?.type || '', j?.error?.code || '');
      return Response.json({ ok: false, error: 'Could not start checkout. Nothing was charged. Please try again later.' }, { status: 502 });
    }
    return Response.json({ ok: true, url: j.url });
  } catch {
    return Response.json({ ok: false, error: 'Could not reach the payment provider. Nothing was charged.' }, { status: 502 });
  }
}
