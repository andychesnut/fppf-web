# Growth and money plan (rewritten 2026-12-03)

**The point:** people come for a free, private picture of where their money goes (the flow chart and cash flow from a bank CSV). They stay for the part no other app has: their money checked against what they stand for, and decisions tested before they make them. They pay for the monthly loop that needs saved history.

The Principal approved this rewrite on 2026-12-03 along with the new product direction (`product_direction.md`, decision of 2026-12-03). The 2026-12-02 plan is in the changelog at the end.

Floor still applies: education and self-assessment only, no advice, no outcome claims, no unsolicited outreach, no paid checkout until the flag is set.

## Where we are (ops-data, 2026-12-03 07:07 UTC)
- 209 landing views all time, 16 in the last 7 days. Waitlist 0. Paid 0.
- Pulse: Hacker News and Stack Exchange work. Reddit (404) and Bluesky (403) do not. The loudest theme in 14 days is "privacy and trust" (5 of 99 items). That's a small sample, but it points the same way as the product: nothing leaves your browser.
- The bottleneck is discovery, not conversion. Nobody can judge the product yet because nobody has seen it.

## 1. What a visitor is offered

| Free, always | Paid plan (stage 2, not before) |
| --- | --- |
| Flow chart of where your money went, from a CSV, in the browser | Saved history across devices, encrypted |
| Cash flow: income, spending, net income or net burn | 12-month cash flow and net worth over time |
| What you stand for: values, lines, goals, rules | Flags checked every month, the monthly check-in |
| Flags on the months you imported | Unlimited saved scenarios, re-run with each month's numbers |
| One scenario with very well and very poorly cases | Reminders |

**Price to test:** $9 a month or $79 a year. It replaces the $49 one-time Full Assessment (E-004), because nobody comes back each month for a one-time report. The waitlist on `/offer` is rewritten to describe the paid plan and shows both prices, labelled not available yet with nothing charged (R7).

## 2. Traffic: four levers, no outreach, about $0

1. **The flow chart is the front door.** A free page, "See where your money went", takes a bank CSV and draws the flow chart in the browser. Posts of personal income-to-spending flow charts are already a familiar genre on personal finance forums (GM observation, unmeasured), but making one by hand is tedious. Ours takes one file and never uploads it. It ends with "Now check it against what you want", which leads into `/start`.
   - **Share image:** shows shares of income, never amounts, plus the site name. This is the built-in loop. Target: 1 share for every 10 charts made.
2. **Pages that answer one question and end in a tool,** picked by the pulse: "Can I afford to quit my job?", "How long would my savings last?", "What's my net burn?", "Where did my money go this year?" Each one answers in the first 100 words, then opens the matching tool (scenario, cash flow, flow chart).
3. **One launch post per channel, once,** rewritten around the flow chart and the values check: Show HN, Product Hunt, Indie Hackers. The GM drafts them in `launch_drafts.md` after the flow chart ships, and the Principal posts them from his own account.
4. **Free directories and newsletters that list tools,** plus Search Console and Bing (the Principal's accounts, still queued).

**Targets and kill rules:**
- Flow chart page live by 2026-12-10.
- Launch posts drafted by 2026-12-12. Posted when the Principal chooses.
- 100 real visitors a week by 2026-12-30. If weekly landing views are under 60 on 2026-12-30, stop writing question pages and put all effort into the flow chart and its share image.
- Flow chart: if fewer than 15 of every 100 visitors to the page make a chart in the first 300 visits, the pitch or the import is wrong. Fix that before anything else.

## 3. Build order (from `product_direction.md`, stage 1)
1. Cash flow from the CSV, with transfers and card payments split out.
2. Flow chart and share image (the growth lever above).
3. Rules tied to values.
4. Flags on imported months.
5. Scenario layers and cases.
6. Net worth from typed balances.

Each one records its prediction and kill rule in `learnings.md` before it ships.

## 4. Money
- **Principle:** charge for the thing a person comes back for, never for the first picture.
- **Gate to charging:** (1) stage 1 passes the Principal's 4-week use; (2) stage 2 storage is built; (3) the Principal has reviewed `docs/gm/legal/`; (4) he sets `PAID_CHECKOUT_ENABLED=true`. Default: checkout stays off.
- **Billing:** the GM's draft (`docs/gm/legal/`) recommends annual-first with renewal built to the California and Colorado rules. The fallback is a 12-month term with no renewal.
- **Modeled, unmeasured:** 1,000 visitors a month, 20% make a chart, 10% of those join the waitlist, 10% of the waitlist pay, so about 2 paying a month at launch. That's the honest scale. $1M ARR needs about 12,700 yearly subscribers (`path_to_1m.md`); no channel is proven.
- **Spend:** no new spend in this plan. Counsel, if the Principal sends the package, is a one-time exception that is his call.

## 5. Run rules
- Each run starts with `pulse/latest.json` and `metrics/latest.json`.
- Each run ships one item from section 3, or a section 2 page, or logs the blocker by name.
- A week with no shipped change triggers a push notification to the Principal.
- Fix the pulse: replace Reddit RSS and Bluesky with sources that answer from GitHub runners, or drop them and say so (kill rule from 2026-12-02, due 2026-12-09).

## Changelog
- **2026-12-03:** rewritten for the all-in-one platform. Front door moves from the alignment score to the flow chart. Paid offer moves from a $49 one-time assessment to a $9 a month or $79 a year plan that needs saved history. Revert word: "assessment" (restore the 2026-12-02 text from git at commit 1d5f1c9).
- **2026-12-02:** first version (pulse, guides, share card on `/keep`, launch posts, $49 one-time plus $5 a month waitlist).
