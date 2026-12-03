# Outside counsel package (draft for the Principal's review, 2026-12-02, revised 2026-12-03)

**Revised 2026-12-03 for the approved platform direction.** The product now stores encrypted balances and transactions (stage 2), flags spending against the person's own rules, models scenarios in layers, and later may connect bank and brokerage accounts and flag investments (stage 3). The questions in section 3 are replaced by the list in `legal/01_assessment.md` section 8. Send that pack (`legal/`) along with what is listed in section 4.

Nothing here has been sent. The Principal reviews it first, then decides whether to send and to whom.

## 1. The ask in one paragraph
A limited-scope, fixed-fee review before a paid plan turns on for a consumer self-assessment and education website. The operator does not give personalized advice. Counsel is asked whether the planned paid product and billing model create regulatory exposure, and what to change.

## 2. What the product is (facts for counsel)
- A website at firstprinciplesmoney.com. Adults only. Education and self-assessment. It does not name or recommend any security, fund or adviser.
- A person says what they want in their own words, enters money and situation as ranges, and sees what is in the way and a "what if" test of a decision. Entered answers stay in the person's browser. The server stores only an email address if the person joins a list, plus anonymous event counts.
- Planned next: the person imports a bank or card CSV export. It is read in the browser and not sent to or stored on the server. No bank login, no aggregator, no credentials held. Bank connection is explicitly off the table for now.
- Paid plan under consideration: about $79 a year or about $9 a month for saved scenarios, a monthly "what moved" reading and reminders. A one-time $49 "Full Assessment" was the earlier idea and has not been built.
- Payments: Stripe. Email: Postmark. Hosting: Vercel. The checkout is off by a flag until the Principal sets it.

## 3. Questions (fixed fee, in priority order)
1. **Adviser status.** Does the planned paid product, as described and with the attached screens, make the operator an investment adviser under federal law or the law of the operator's home state? What must change if so?
2. **Safeguards Rule.** Does it make the operator a financial institution, in particular once the in-browser CSV import exists?
3. **Recurring billing.** The earlier internal memo recommended one-time pricing only to avoid automatic-renewal law (ROSCA, California ARL). The plan now needs recurring revenue. What must checkout, cancellation, reminders and records include in each state we are likely to sell in? Is a fixed-term annual plan without auto-renewal a workable fallback?
4. **Trademark.** Clearance on "First Principles Money", with attention to Principal Financial Services' PRINCIPAL marks and opposition 91290761 (see `legal_memo_addenda.md`).
5. **Terms and privacy.** A one-hour review of the terms, privacy page, and the "Education, not advice" wording.
6. **Partner pay-for-results.** We may pay a partner 30 percent of what a referred customer pays. Any problem given we are not an adviser and refer no one to an adviser?

## 4. What to send
- `docs/gm/legal_memo.md` and `docs/gm/legal_memo_addenda.md` (the GM's internal memo, not legal advice).
- `docs/gm/product_direction.md` (the 2026-12-02 decision section) and `docs/gm/path_to_1m.md`.
- Screenshots of `/start`, `/home`, `/what-if`, `/keep`, `/offer`, `/privacy`, `/terms` (to capture before sending).
- Terms and privacy text from `app/terms/page.tsx` and `app/privacy/page.tsx`.
- Not available yet: a Full Assessment report template. The paid plan is described, not built. Say so.

## 5. Picking counsel (the GM has not verified any firm)
- Look for a solo or small-firm lawyer with securities or fintech and consumer-protection experience who offers a fixed fee for a limited scope.
- Ask for the fee in writing before work starts, a turnaround time, and a one-page written answer to each question.
- Do not accept hourly billing without a cap.
- Cost: GM estimate $1,500 to $4,000, unmeasured and unquoted.

## 6. Decisions for the Principal
- Send, and to whom.
- The spend. It is outside the $100 monthly envelope, so it is a one-time exception.
- If not now: the fallback is a one-time, fixed-term product with no investing content, per the memo's section 12.
