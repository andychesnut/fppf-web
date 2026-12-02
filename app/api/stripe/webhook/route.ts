import { ready } from '@/lib/db.ts';
import { verifySignature } from '@/lib/stripe.ts';

export const dynamic = 'force-dynamic';

type Obj = Record<string, unknown>;
const str = (v: unknown, max = 200): string | null => (typeof v === 'string' && v ? v.slice(0, max) : null);

// Stripe calls this after a payment or a refund. Every call must carry a valid signature.
// Stored: the Stripe ids, the buyer's email, amount, currency, status. Never card details.
export async function POST(req: Request) {
  const body = await req.text();
  if (!verifySignature(body, req.headers.get('stripe-signature'), process.env.STRIPE_WEBHOOK_SECRET, Math.floor(Date.now() / 1000)))
    return Response.json({ ok: false }, { status: 400 });
  let ev: { type?: string; livemode?: boolean; data?: { object?: Obj } };
  try { ev = JSON.parse(body); } catch { return Response.json({ ok: false }, { status: 400 }); }
  const o = ev.data?.object || {};
  try {
    const q = await ready();
    if (!q) return Response.json({ ok: true, stored: false });
    if (ev.type === 'checkout.session.completed' && o.payment_status === 'paid') {
      const details = (o.customer_details || {}) as Obj;
      const amount = typeof o.amount_total === 'number' ? o.amount_total : null;
      const inserted = await q`insert into purchases (stripe_session_id, stripe_payment_intent, stripe_customer_id, email, amount_total, currency, livemode)
        values (${str(o.id)}, ${str(o.payment_intent)}, ${str(o.customer)}, ${(str(details.email) || '').toLowerCase() || null}, ${amount}, ${str(o.currency, 8)}, ${ev.livemode === true})
        on conflict (stripe_session_id) do nothing returning id`;
      // Count it once, and keep test payments out of the real number.
      if (inserted.length) await q`insert into events (name, anon_id, props) values (${ev.livemode === true ? 'purchase' : 'purchase_test'}, '', ${JSON.stringify({ price: amount === null ? 0 : amount / 100 })}::jsonb)`;
    } else if (ev.type === 'charge.refunded' && str(o.payment_intent)) {
      await q`update purchases set status = 'refunded' where stripe_payment_intent = ${str(o.payment_intent)}`;
    }
    return Response.json({ ok: true, stored: true });
  } catch {
    // A 500 makes Stripe retry later, which is what we want if the database was down.
    return Response.json({ ok: false }, { status: 500 });
  }
}
