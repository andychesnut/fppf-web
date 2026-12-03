# Written information security program, draft 1 (2026-12-03)

**Status:** a draft by the GM for the Principal's review. It is not in force. Nothing is stored on our servers beyond what is stored today (email for the waitlist, anonymous event counts, purchase records) until the Principal accepts this program. Not legal advice.

**Why this exists:** once we store a person's balances and transactions (stage 2), we are probably a "financial institution" under the FTC Safeguards Rule (16 CFR Part 314; see `01_assessment.md` section 3). The rule requires a written program with the elements below. Below 5,000 people, four elements are optional; we do light versions of them anyway, because they're cheap at this size and expensive to add later.

## 1. Who is responsible
- **Qualified individual:** the Principal. The rule requires a named person. An agent can't be it. The GM runs the controls and reports on them.
- **Annual report:** the GM writes a one-page report each December on the program's state, risks, incidents and changes, and the Principal signs it off. First report: 2027-12.

## 2. What we hold (data inventory)

| Data | Where | Encrypted how | Who can read it | Kept until |
| --- | --- | --- | --- | --- |
| Email address | Neon (Postgres) | At rest by the provider | Principal (database console) | Account deleted |
| Balances, transactions, history (stage 2) | Neon | At rest by the provider, plus per-person field encryption (section 3) | Nobody in plain text without the master key | Account deleted, or 24 months inactive |
| Values, rules, goals (stage 2) | Neon | Same as above | Same | Same |
| Free-text reflections | The person's browser only | n/a | The person | The person clears it |
| The raw CSV file | Never leaves the browser | n/a | The person | Not kept |
| Purchase records | Neon and Stripe | At rest by each provider | Principal | 7 years (tax records) |
| Anonymous event counts | Neon | At rest | Principal, GM via `ops-data` totals | Indefinitely, no personal data |
| Card numbers | Stripe only, never us | Stripe | Stripe | Stripe's policy |

**Never collected:** SSNs, full bank or card account numbers, bank passwords, government ID.

## 3. Safeguards
1. **Encryption in transit:** HTTPS everywhere (Vercel). HSTS on.
2. **Encryption at rest:** the database provider encrypts storage (Neon states this; the GM hasn't verified their current documentation).
3. **Per-person encryption of financial fields:** each person gets their own data key. Balances, transaction lines, values and rules are stored as AES-256-GCM ciphertext under that key. The data keys are themselves encrypted with a master key kept in a Vercel environment variable that only the Principal enters. The GM never sees or holds the master key (floor: never hold a credential).
   - **Why it matters:** a stolen database copy without the master key exposes no readable financial data. Breach rules generally treat properly encrypted data differently when the key isn't taken.
   - **Trade-off:** losing the master key means losing everyone's saved data. The Principal keeps a second copy offline. Rotation: re-encrypt the data keys under a new master key once a year, and at once after any suspected exposure.
4. **Sign-in:** passkeys first, with an emailed one-time link as the fallback. We store no passwords. Whether an email link meets the rule's multi-factor requirement for customers is a question for counsel (`01_assessment.md`, question 2). Until it's answered, the qualified individual approves passkey-or-link in writing as the reasonably equivalent control.
5. **Admin access:** only the Principal has accounts on Vercel, Neon, GitHub, Stripe and Postmark, each with multi-factor sign-in. He confirms this once and on each annual report. Scheduled GM runs have no database credentials and read only the aggregate `ops-data` feed.
6. **Least data:** we only save what the person chooses to save. Each import shows exactly what will be stored before it is.
7. **Logs:** no financial field, email address or transaction text is written to application logs. Errors log a person's random ID, not their data.
8. **Secure development:** every change goes through tests and a production build before it reaches `main`. Any change touching storage, encryption or sign-in gets a review by a separate agent that hasn't seen the work, and the Principal is told in the run log.
9. **Change management:** schema changes are versioned migrations in the repo. No hand edits to production data.
10. **Disposal:** deleting an account erases its rows at once. Provider backups roll off on the provider's schedule (the GM hasn't verified the window). Accounts inactive for 24 months get an email warning, then deletion 30 days later.
11. **Monitoring:** Vercel and Neon access logs stay on. The GM checks `/api/health` every run. A vulnerability scan of dependencies (`npm audit`) runs weekly in GitHub Actions. A penetration test is optional below 5,000 people; we'll do one before 5,000 or before bank sync, whichever comes first.
12. **Service providers:** Vercel (hosting), Neon (database), Postmark (email), Stripe (payments), and later an aggregator. Before adding any provider that touches personal data, the GM records its security terms here and the Principal approves.

## 4. Training
The Principal and any future person with access reads this program once a year. Every GM run reads the floor, which includes the data rules.

## 5. Incident response plan
1. **Detect:** anything that suggests data was read, changed or taken by someone who shouldn't have it. That includes a leaked master key, a leaked admin credential, an exposed backup, or a bug that shows one person's data to another.
2. **Contain, same day:** rotate the exposed credential or key. Take the affected feature offline behind a flag. Keep the logs.
3. **Tell the Principal at once** with a push notification. Only he talks to outside parties.
4. **Assess within 72 hours:** what data, how many people, which states, and whether it was encrypted with the key safe.
5. **Notify** as the law requires (deadlines and thresholds are in `01_assessment.md` section 4). Draft the notices in plain words: what happened, what data, what we've done, what the person can do.
6. **Fix and record:** a dated entry in the run log, the cause, and the change that prevents it recurring.

## 6. Review
This program is reviewed each December and after any incident, any new provider, or bank sync.
