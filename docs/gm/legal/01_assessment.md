# Legal and regulatory assessment of the platform, draft 1 (2026-12-03)

**Author:** the GM, a non-lawyer agent. **Status:** draft for the Principal's review. Nothing is sent. Not legal advice. It builds on memo version 1 (`../legal_memo.md`). Research was done on 2026-12-03 from public sources. Confidence marks, as in memo version 1:
- **Read:** the primary source was read.
- **Secondary:** only a law-firm or news summary was read.
- **Unverified:** neither was read.

Colorado statute text came from a mirror that is current through fall 2025, so 2026 session changes may be missing.

## 1. Bottom line, and the new product rules

1. **Stage 1 (browser only) can ship now.** It raises no new legal question beyond memo version 1, as long as rules R1 to R18 hold.
2. **Storing balances and transactions (stage 2) almost certainly makes us a "financial institution" under the FTC Safeguards Rule.**
   - That means a written security program, a named qualified individual, encryption, multi-factor sign-in, vendor oversight, and breach notice to the FTC.
   - A draft program is in `02_security_program.md`.
   - The cost is mostly discipline, not money.
3. **Most of the platform is clear of the investment adviser line if it never advises about securities.**
   - Cash flow, net worth, flags on spending and income, and job or life scenarios are all fine.
   - The two risky features are investment flags (checking holdings against a person's values) and investment mix against a target. Both stay in stage 3, behind counsel.
   - In Colorado, the publisher exclusion doesn't help us. The only safe ground is not advising about securities at all.
4. **A yearly plan that renews is workable.** It needs a checkout and an account page built to ROSCA, California and Colorado rules. The FTC click-to-cancel rule is gone, but the state rules carry most of the same duties.
5. **Bank sync (stage 3) has no blocking law today.** The CFPB data-rights rule is stayed and being rewritten. Plaid's own developer policy is the real bar, and our security program meets most of it.
6. **Counsel:** the GM recommends a fixed-fee review before checkout goes on. The questions are in section 8. The Principal decides whether and when to send them.

**New product rules.** These add to R1 to R11. Each traces to a section below.

| # | Rule | From |
| --- | --- | --- |
| R12 | Flags compare money only to rules the person wrote. The product never sets its own threshold for what is "too much". | 2 |
| R13 | Scenarios show editable assumptions, three cases at least, and a "hypothetical" label. No case is called likely or recommended. | 2 |
| R14 | No flag, screen or email names, rates or screens a security, fund, or holding, and none suggests an asset mix. Stage 3 investment features ship only after counsel. | 2 |
| R15 | No financial data is stored server-side until `02_security_program.md` is accepted by the Principal. After that, only encrypted, only what the person chose to save. | 3 |
| R16 | Recurring plans follow section 5: terms before billing details, separate renewal consent kept on record, online cancel in two clicks, a reminder 25 to 40 days before a yearly renewal, and notice of price changes. | 5 |
| R17 | Adults only. If the app learns a user is under 18, it closes the account and deletes the data. No feature is aimed at minors. | 6 |
| R18 | Data is never sold, rented, or used for advertising, including data that comes from an aggregator. | 6, 7 |

## 2. The adviser line, feature by feature

**The law.**
- **Federal:** an adviser is someone paid to be in the business of advising on the value of securities or the advisability of investing in them (15 U.S.C. 80b-2(a)(11), read). Lowe v. SEC excludes impersonal publications of general circulation (read).
- **SEC release IA-1092 (1987, read):** a "general recommendation to allocate assets in securities, life insurance, and tangible assets" is not specific investment advice. Advice about specific securities or categories of securities is.
- **Colorado, C.R.S. 11-51-201(9.5) (read):**
  - The definition expressly includes financial planners who give investment advice as part of other services for pay.
  - The publisher exclusion is narrower than the federal one: it requires a paid regular circulation, or a newsletter that doesn't advise on readers' specific situations.
  - **Our output is built from one person's own numbers, so we can't count on a publisher exclusion.** We must stay out of securities advice altogether.
- **SEC policy since 2024:** nothing new on planning tools that don't recommend securities. The 2023 predictive analytics proposal was withdrawn on 2025-06-17 (secondary).

| Feature | GM read | Why |
| --- | --- | --- |
| Cash flow, net burn, flow chart | Low | Arithmetic on the person's own transactions. No securities content. |
| Values, rules, flags on spending and income | Low | Compares money to the person's own written rules (R12). Not advice about securities. |
| Scenarios (go independent, a new payment) | Low to moderate | Life and cash decisions, not securities. Moderate only if a case assumes market returns. Those must be the person's own editable assumption, shown as a range (R1, R13). |
| Net worth, investment totals | Low | Totals from statements or typing. |
| Investment mix against the person's own target | **Moderate. Stage 3, counsel.** | Showing "you're at 88%, your target is 70%" isn't a recommendation. But it sits on the "categories of securities" line, and in Colorado it's for pay and personal. |
| Investment flags against values ("a fund you hold includes weapons makers") | **High. Stage 3, counsel.** | It is information about specific securities, tailored to the person, for a fee. That's the core of the adviser definition, whatever the intent. |

## 3. The Safeguards Rule

**The law (16 CFR Part 314, read).**
- It covers anyone "significantly engaged" in activities that are financial in nature (314.2(h)). Those activities, in 12 CFR 225.28 (read), include:
  - "providing educational courses, and instructional materials to consumers on individual financial management matters";
  - storing or processing financial data.
- No budgeting-app example is listed. The GM's inference is that a paid platform storing people's transactions is covered.
- Under 5,000 consumers (314.6), four items are optional: the written risk assessment, continuous monitoring or pen tests, the written incident response plan, and the annual report. Everything else applies: a qualified individual, access controls, encryption, multi-factor sign-in, vendor oversight, training, and disposal.

**Applied.**
- The free, browser-only stage 1 holds no customer financial data on our side. It's probably outside the rule, and if inside, there's little to protect.
- Stage 2 is inside it. `02_security_program.md` covers every element, including the four optional ones in light form.
- **Open point for counsel:** does an emailed one-time sign-in link count as multi-factor for customers? The draft uses passkeys first.

## 4. Breach notice

- **FTC (314.4(j), read):**
  - Applies when unencrypted customer information of at least 500 consumers is acquired without authorization.
  - Notify the FTC as soon as possible, and no later than 30 days after discovery.
- **Colorado (C.R.S. 6-1-716, read):**
  - Notify affected residents within 30 days of determining that a breach occurred.
  - Notify the Attorney General if 500 or more Colorado residents are affected, and the credit bureaus above 1,000.
  - Encrypted data is excluded unless the key was also taken.
- **Colorado security duty (6-1-713.5, read):** reasonable security for the data and the size of the business, and vendors must be held to the same by contract.
- **Other states:** each has its own breach law. Not surveyed. The 30-day Colorado clock is among the shortest, so the plan uses it everywhere.
- **Applied:** per-person encryption with the master key held apart (`02_security_program.md`, section 3) is the single best protection. It keeps most incidents out of both notice laws.

## 5. Recurring billing

- **FTC:**
  - The 2024 click-to-cancel rule was vacated in July 2025.
  - The 1973 rule text was restored on 2026-02-12.
  - A new rulemaking started on 2026-03-13, with no proposed rule yet (read, Federal Register).
  - Enforcement continues under ROSCA and Section 5.
- **ROSCA (15 U.S.C. 8403, read):**
  - disclose all material terms clearly before taking billing information;
  - get express informed consent before charging;
  - give a simple way to stop.
- **California ARL, as amended from 2025-07-01 (secondary; the statute site blocked the fetch):**
  - affirmative consent to the renewal terms;
  - keep the consent record for 3 years or 1 year after termination, whichever is longer;
  - online cancel for online sign-ups;
  - a yearly reminder with the amount, frequency and how to cancel;
  - notice of price changes. The exact notice window is unverified.
- **Colorado (C.R.S. 6-1-732, read; 2025 amendment SB25-145 secondary, operative about 2026-02-16):**
  - clear terms before purchase;
  - a written acknowledgment that says how to cancel;
  - a simple online cancellation;
  - a renewal notice 25 to 40 days before a renewal that extends the contract past 12 months;
  - notice of material changes;
  - rules on retention offers.
  - The exemption for licensed financial institutions doesn't apply to us.

**GM position (R16):**
- Offer $79 a year and $9 a month, both renewing, built to the strictest of the above.
- Send a reminder 25 to 40 days before every yearly renewal.
- Keep consent records for 3 years past termination.
- Cancel online in two clicks, with no retention offer before the cancel button.
- **Fallback if counsel says otherwise:** a 12-month term with no renewal.

This replaces memo version 1's R11 (one-time charges only) once the checkout is built to R16. Until then R11 stands.

## 6. Privacy, age

- **Colorado Privacy Act (6-1-1304, read):**
  - It applies at 100,000 Colorado consumers a year, or 25,000 plus revenue from selling data. We are far below both.
  - It also exempts GLBA financial institutions at the entity level, and GLBA data at the data level. If we're a Safeguards Rule institution, we may be exempt anyway. That's the GM's inference, untested.
- **Texas and Nebraska:** no volume threshold, but SBA small businesses are exempt except for consent before selling sensitive data (Texas read, Nebraska secondary). We never sell (R18).
- **Most other states** start at 25,000 to 100,000 consumers (unverified).
- **Minors:**
  - COPPA covers children under 13 only.
  - Colorado SB24-041 (effective 2025-10-01, secondary) adds duties for anyone who knows, or willfully ignores, that a user is under 18, with no volume threshold. Hence R17.
  - App store age laws (Texas, California from 2027-01-01) aim at app stores and their apps, likely not a web app. Re-check if a native app ships.
- **Applied:** the privacy text in `03_privacy_and_terms_changes.md` meets the CalOPPA list from memo version 1, plus storage, encryption, export and deletion.

## 7. Bank and brokerage sync (stage 3)

- **CFPB Section 1033 rule (read, CFPB page; status partly secondary):**
  - Compliance dates were stayed by a court on 2025-10-29.
  - The CFPB is reconsidering the rule, and a revised proposal reportedly went to White House review around 2026-08-04, possibly allowing banks to charge for data access.
  - Nothing was published as of 2026-12-03.
  - If the current text survives, an app that receives data must:
    - collect only what's reasonably necessary, with no ads, cross-selling or sale;
    - get the person's permission again every 12 months;
    - make revoking as easy as signing up;
    - meet the Safeguards Rule.
  - **GM position:** build to those four duties anyway.
- **Plaid developer policy (read, effective 2026-04-19):**
  - safeguards and encryption at rest and in transit;
  - patching, monitoring and an incident plan;
  - no selling or renting data;
  - prompt breach notice to Plaid;
  - our privacy policy must disclose Plaid and link to its policy;
  - a security questionnaire before production access to OAuth banks.
- **Cost:** aggregator pricing is per connection and could break the $100 envelope. Not quoted. A decision for the Principal when stage 3 comes.
- **The floor:** "never hold a credential." Aggregator access tokens are credentials to a person's bank data. The Principal's ruling of 2026-12-02 (8) keeps connected accounts off until counsel. This assessment doesn't change that.

## 8. Risk register and questions for counsel

**Risk register** (severity times likelihood, GM judgment):

| Risk | Severity | Likelihood now | Control |
| --- | --- | --- | --- |
| Treated as an unregistered adviser for investment flags | High | Low (not built) | R14, stage 3 behind counsel |
| Data breach of stored financial data | High | Low to moderate once stage 2 ships | `02_security_program.md`, per-person encryption, R15 |
| Renewal billing complaint or state action | Moderate | Moderate if built loosely | R16, refunds on renewal |
| Safeguards Rule gaps (MFA for customers) | Moderate | Moderate | Passkeys, question 2 |
| Scenario read as a promise | Moderate | Low | R5, R13 |
| A minor using the app | Moderate | Low | R17 |
| Trademark conflict (memo addendum 1) | Moderate | Low | Unchanged |

**Questions for counsel** (one fixed-fee engagement, in priority order):
1. **Adviser status, federal and Colorado.** With the attached screens, do any stage 1 or stage 2 features make the operator an investment adviser? What would investment mix against the person's own target, and investment flags against their values, need to be safe?
2. **Safeguards Rule.**
   - Confirm coverage once financial data is stored.
   - Do passkeys first, with an emailed one-time link as the fallback, meet 314.4(c)(5) for customers?
   - Is the draft program adequate?
3. **Renewal billing.** Review the planned checkout, consent record, reminder and cancel flow against ROSCA, California and Colorado. Is anything missing for the other states we're likely to sell in?
4. **Privacy and terms.** A one-hour review of `03_privacy_and_terms_changes.md`.
5. **Bank sync.** What must be in place before using an aggregator? Does holding aggregator tokens change anything above?
6. **Trademark clearance** on "First Principles Money" (memo addendum 1), and on the strata mark adopted 2026-12-04 (`docs/brand/`).

**Cost:** GM estimate $2,000 to $5,000 for a fixed-fee limited review, unquoted and unmeasured. This is a one-time exception to the $100 envelope and the Principal's call. **Needed by:** before `PAID_CHECKOUT_ENABLED` is set, and before any stage 3 work.

## 9. What was not verified
- California ARL statute text (summaries only), and the exact California price-change notice window.
- Colorado 2026 session changes, and the SB25-145 operative date (secondary).
- State breach laws outside Colorado, and privacy thresholds outside Colorado and Texas.
- Neon's encryption-at-rest and backup-retention documentation.
- Aggregator pricing.
- Whether financial data counts as "sensitive data" under Texas or Nebraska law.

## 10. Sources
- 16 CFR 314.2, 314.4, 314.6: https://www.law.cornell.edu/cfr/text/16/314.2 , https://www.law.cornell.edu/cfr/text/16/314.4 , https://www.law.cornell.edu/cfr/text/16/314.6
- 12 CFR 225.28: https://www.law.cornell.edu/cfr/text/12/225.28
- 15 U.S.C. 80b-2: https://www.law.cornell.edu/uscode/text/15/80b-2
- Lowe v. SEC: https://www.law.cornell.edu/supremecourt/text/472/181
- SEC release IA-1092: https://www.sec.gov/files/rules/interp/1987/ia-1092.pdf
- C.R.S. 11-51-201: https://colorado.public.law/statutes/crs_11-51-201
- CFPB data rights: https://www.consumerfinance.gov/compliance/compliance-resources/other-applicable-requirements/personal-financial-data-rights/ ; 12 CFR 1033.421: https://www.law.cornell.edu/cfr/text/12/1033.421
- FTC negative option rulemaking, 2026-03-13: https://www.federalregister.gov/documents/2026/03/13/2026-04952/rule-concerning-the-use-of-prenotification-negative-option-plans
- ROSCA, 15 U.S.C. 8403: https://www.law.cornell.edu/uscode/text/15/8403
- California ARL summary: https://btlaw.com/en/insights/alerts/2025/california-expands-automatic-renewal-law-new-requirements-now-in-effect
- C.R.S. 6-1-732: https://colorado.public.law/statutes/crs_6-1-732 ; SB25-145: https://leg.colorado.gov/bills/SB25-145
- C.R.S. 6-1-1304: https://colorado.public.law/statutes/crs_6-1-1304
- C.R.S. 6-1-716: https://colorado.public.law/statutes/crs_6-1-716 ; 6-1-713.5: https://colorado.public.law/statutes/crs_6-1-713.5
- Texas TDPSA: https://www.texasattorneygeneral.gov/consumer-protection/file-consumer-complaint/consumer-privacy-rights/texas-data-privacy-and-security-act
- Colorado SB24-041: https://leg.colorado.gov/bills/sb24-041
- Plaid developer policy: https://plaid.com/developer-policy/
