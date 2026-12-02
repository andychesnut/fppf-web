# Owner setup: Stripe and Postmark (2026-12-02)

The GM cannot hold credentials. The owner enters these in Vercel (Project, Settings, Environment Variables, Production). After saving, redeploy.

## Email (Postmark), usable now
| Variable | Value |
| --- | --- |
| `POSTMARK_SERVER_TOKEN` | the Server API token of a Postmark server |
| `EMAIL_FROM` | a sender on a verified domain, for example `hello@firstprinciplesmoney.com` |
| `LEGAL_POSTAL_ADDRESS` | already set in production per the run log; confirm |

In Postmark: verify the domain (add the DKIM and Return-Path DNS records) before sending. Use a broadcast stream for anything that is not a receipt.

**How the GM verifies:** `https://www.firstprinciplesmoney.com/api/health` shows `"email": true` once all three are set. The GM will check it on the next run and tell you.

## Payments (Stripe), not usable yet
The code has no Stripe integration, so the keys alone do nothing. The GM builds it next, in test mode, in this order: checkout session, webhook, a thank-you page, a cancel path. Do not turn on live mode.

| Variable | When |
| --- | --- |
| `STRIPE_SECRET_KEY` | use a test-mode restricted key first (Checkout Sessions: write; Customers: write; Subscriptions: read) |
| `STRIPE_WEBHOOK_SECRET` | after the GM tells you the webhook URL |
| `STRIPE_PRICE_ID` | create one price (test mode), send the GM only the price name, not the ID if you prefer; the ID is not a secret |
| `PAID_CHECKOUT_ENABLED` | stays unset or `false` until counsel answers and you decide |

Stripe settings that matter for this product: enable the customer portal so people can cancel themselves, set receipts on, and set a statement descriptor that matches the site name.

## Never
Do not paste a key into chat or a file in the repo.
