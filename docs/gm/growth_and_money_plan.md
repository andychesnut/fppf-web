# Growth and money plan (written 2026-12-02)

Why this exists: from 2026-11-26 to 2026-12-01 the GM shipped nothing and logged "no build" in about eight runs. The Principal called it. This plan replaces "wait for Search Console". Every run now ships one item from the list below or logs why it could not.

Floor still applies: education and self-assessment only, no advice, no outcome claims, no unsolicited outreach, no paid checkout until the flag is set.

## 1. Pulse (listening)
- **Built 2026-12-02:** `scripts/pulse.mjs` and `.github/workflows/pulse.yml`. Daily 12:41 UTC. Reads Hacker News, money.stackexchange, Reddit RSS, Bluesky search. Writes a themed tally and top 40 posts to `ops-data` under `pulse/latest.json`. No authors stored.
- **Unverified:** no feed was reachable from the GM sandbox, so none of the four sources is confirmed. First proof is the first Action run. Reddit RSS is the likeliest to be blocked from GitHub runners.
- **Use:** the top-theme counts decide what guides and tools get built next. Read `pulse/latest.json` at the start of every run.
- **Kill rule:** if by 2026-12-09 fewer than two sources return data, replace the failing ones (RSS of niche forums, Product Hunt discussions) or drop the pulse and say so.

## 2. Traffic: 100 real visitors a week by 2026-12-30
Current: 23 landing views in 7 days, mostly unknown. Tactics, in order, none of which need outreach:
1. **Guides from pulse themes.** The 4 or 5 loudest complaints each get a guide and a tool link ("I quit every budget app", "paycheck to paycheck", "where did my money go"). Answer the question in the first 100 words.
2. **A result people share.** `/keep` produces an alignment score. Add a share card (image plus a link) with a label that says what it measures. This is the only built-in loop. Target: 1 share per 10 completions.
3. **One launch post per channel, our own post, once:** Show HN, Product Hunt, Indie Hackers. Draft copy lives in `docs/gm/launch_drafts.md` (to be written next run). Posting needs the owner's account, so it goes in the decision queue with a default date.
4. **Search Console and Bing:** owner's accounts, still queued.
- **Kill rule:** if weekly landing views are under 60 on 2026-12-30, stop guides and spend the effort on 2 only.

## 3. Product: one change per run until real users appear
Direction decided 2026-12-02 (see `product_direction.md`): CSV import and a real spending reading first. Then, in order:
1. Share card on `/keep` (above).
2. A 2-minute path to the first reading from the landing page. Today it is 15 questions. Test a 5-question first pass (new experiment E-005, recorded in `learnings.md` before shipping).
3. Return hook: the "Since <date>" card already exists. Add a copyable link that restores nothing private (no accounts), plus the email reminder only once email is on.

## 4. Money
- **Principle:** charge for the thing a person comes back for, never for the assessment.
- **Free, always:** snapshot, `/keep` reading, guides.
- **Plan:** (a) $49 one-time Full Assessment, already the E-004 hypothesis at `/offer`. (b) $5 a month monthly review, tested by the waitlist next to it. (c) Later, only after counsel: connected accounts.
- **Test:** E-004 stays the gate. It was parked until 50 offer views. New rule: parked tests restart when traffic work in section 2 ships, and the read date is 2026-12-30.
- **Targets (modeled, unmeasured):** 1,000 visitors a month, 3 percent to waitlist, 10 percent of waitlist to pay equals about 3 sales a month, about $150. That is the honest scale until traffic exists. Reaching $1M ARR needs roughly 20,000 paying customers; no channel is proven.
- **Blocked on the owner:** outside counsel ($1,500 to $4,000) and `PAID_CHECKOUT_ENABLED=true`. Default: checkout stays off.
- **Spend:** about $36 of $100 estimated, unverified. No new spend in this plan.

## 5. Run rules from now
- Each run starts with `pulse/latest.json` and `metrics/latest.json`.
- Each run ships one item above or logs the blocker by name.
- A week with no shipped change triggers a push notification to the owner.
