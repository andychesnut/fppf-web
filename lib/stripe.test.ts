import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkoutOpen, checkoutParams, keyMode, sign, verifySignature } from './stripe.ts';

test('key mode comes from the prefix only', () => {
  assert.equal(keyMode('sk_test_abc'), 'test');
  assert.equal(keyMode('rk_test_abc'), 'test');
  assert.equal(keyMode('sk_live_abc'), 'live');
  assert.equal(keyMode('rk_live_abc'), 'live');
  assert.equal(keyMode('pk_test_abc'), 'none');
  assert.equal(keyMode(''), 'none');
  assert.equal(keyMode(undefined), 'none');
});

test('checkout is closed unless the flag is exactly true and a key is set', () => {
  assert.deepEqual(checkoutOpen({}), { ok: false, reason: 'flag' });
  assert.deepEqual(checkoutOpen({ STRIPE_SECRET_KEY: 'sk_test_x' }), { ok: false, reason: 'flag' });
  assert.deepEqual(checkoutOpen({ PAID_CHECKOUT_ENABLED: 'TRUE', STRIPE_SECRET_KEY: 'sk_test_x' }), { ok: false, reason: 'flag' });
  assert.deepEqual(checkoutOpen({ PAID_CHECKOUT_ENABLED: 'true' }), { ok: false, reason: 'key' });
  assert.deepEqual(checkoutOpen({ PAID_CHECKOUT_ENABLED: 'true', STRIPE_SECRET_KEY: 'rk_test_x' }), { ok: true });
});

test('checkout params: one-time payment, www return addresses, inline or stored price', () => {
  const a = checkoutParams({ site: 'https://www.firstprinciplesmoney.com', amountUsd: 49, name: 'Monthly review' });
  assert.equal(a.get('mode'), 'payment');
  assert.equal(a.get('success_url'), 'https://www.firstprinciplesmoney.com/checkout/success');
  assert.equal(a.get('cancel_url'), 'https://www.firstprinciplesmoney.com/checkout/cancel');
  assert.equal(a.get('line_items[0][price_data][unit_amount]'), '4900');
  assert.equal(a.get('line_items[0][price_data][currency]'), 'usd');
  assert.equal(a.get('line_items[0][price]'), null);
  const b = checkoutParams({ site: 'https://x.test', amountUsd: 49, priceId: 'price_123', name: 'n' });
  assert.equal(b.get('line_items[0][price]'), 'price_123');
  assert.equal(b.get('line_items[0][price_data][unit_amount]'), null);
});

test('webhook signature: accepts a fresh signed body, rejects everything else', () => {
  const secret = 'whsec_made_up_for_tests';
  const body = '{"id":"evt_1","type":"checkout.session.completed"}';
  const now = 1_800_000_000;
  const good = sign(body, secret, now);
  assert.equal(verifySignature(body, good, secret, now), true);
  assert.equal(verifySignature(body, good, secret, now + 299), true);
  assert.equal(verifySignature(body, good, secret, now + 301), false, 'stale');
  assert.equal(verifySignature(body + ' ', good, secret, now), false, 'altered body');
  assert.equal(verifySignature(body, good, 'whsec_other', now), false, 'wrong secret');
  assert.equal(verifySignature(body, null, secret, now), false);
  assert.equal(verifySignature(body, good, undefined, now), false);
  assert.equal(verifySignature(body, 'v1=abc', secret, now), false, 'no timestamp');
  assert.equal(verifySignature(body, 't=' + now, secret, now), false, 'no signature');
  assert.equal(verifySignature(body, 't=' + now + ',v1=zz', secret, now), false);
  assert.equal(verifySignature(body, 't=' + now + ',v1=deadbeef,' + good.split(',')[1], secret, now), true, 'any matching v1 passes');
});
