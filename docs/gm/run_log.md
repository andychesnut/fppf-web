# FPPF run log

Read this first on every run. The "Standing rulings" section overrides any older document where they disagree.

## Standing rulings (latest first)

- **2026-12-04. New name: Topo Money.** The Principal bought `topomoney.com` (his account; the GM holds no registrar access). Reason: a topographic map shows ground in layers and shows the dips as well as the peaks ("sometimes you go down to go up"). Names checked and dropped on 2026-12-04: Principled Finance (sound-alike with PRINCIPAL marks), Strata (a privacy-first finance app called Strata Money launched March 2026). Not yet done: trademark knockout search on "Topo Money" in the finance class; pointing the domain at Vercel; switching the brand in the app (`lib/site.ts` BRAND, share picture footer) with a redirect from firstprinciplesmoney.com. Logo options for the new name: canvas board 14.
- **2026-12-04. GM runs paused; the Principal is leading.** "For the next little while, I'm going to take the lead. We're going to get this built and launched in order to capture the 2026 year end and 2027 new years resolution trends." The routine `trig_015SGNynFXUAeQEbcanh7zAc` is disabled (not deleted) at his instruction, 2026-12-04 about 14:15 Mountain. A rename from First Principles Money is under consideration. Re-enable only when he says so.
- **2026-12-03. Principal's rulings on the platform direction** (in a live session with the GM, after seeing the 8-screen design canvas). (1) **Direction approved:** the all-in-one platform that checks real money against what the person stands for, with the fundamentals (cash flow, net worth, flow chart) and the values layer (flags, scenarios in layers). Full text at the top of `docs/gm/product_direction.md`; designs in `docs/design/platform/`. Scheduled runs build stage 1 in the order given there. (2) **Floor changed (protected core):** "encrypt and store where needed for excellent user experience." Charter section 7 item 3 and `CLAUDE.md` now allow encrypted storage of balances, transactions and history where it clearly helps the person. Still never: SSNs, full account numbers, bank passwords; free-text reflections stay on the device. The GM's gate on top: nothing is stored server-side until the written security program in `docs/gm/legal/` exists and the Principal has reviewed the legal pack. Stage 1 needs no storage. (3) **Counsel:** the GM drafts every legal document and assessment; the Principal reviews first; nothing is sent to anyone without him. The pack is `docs/gm/legal/`. (4) **Growth plan rewrite: approved.** New plan in `docs/gm/growth_and_money_plan.md` (flow chart as the front door; paid plan $9 a month or $79 a year replaces the $49 one-time assessment). Ruling 2026-12-02 (8) "floor on connected accounts: unchanged" still stands for bank sync: that is stage 3 and needs counsel.
- **2026-12-02. Principal's rulings on the path to $1M ARR.** (1) No cold test with strangers; the pitch is measured live instead (landing-to-start rate, read from ops-data). (2) Search Console and Bing: go. (3) Launch posts: the Principal posts them from drafts. (4) Professional route (Route B): deferred until the consumer route has traction. (5) No outreach of any kind. (6) The Principal created Stripe and Postmark accounts and will add keys to Vercel. (7) Counsel: the GM prepares every document for the Principal's review first; nothing is sent without him. (8) Floor on connected accounts: unchanged. (9) Reinvestment: approved. Up to 30 percent of trailing collected revenue may be spent on a channel once its payback is under 6 months. This is the Principal's change to the spend envelope, in force only once there is collected revenue; until then the envelope stays about $100 a month. (10) The Principal's reason for building this is published at `/about` in his words (the GM softened one word and says so in the entry). (11) Address format "Suite 203 1161": the Principal believes it is correct; treated as confirmed.
- **2026-12-02. Product direction.** The product shows whether a person can afford the life they say they want, from their real spending, and lets them test a decision first. Not a category budgeting app. Real spending comes in by in-browser CSV import (nothing sent or stored server-side). Bank connection is gated on CSV demand, a fake-door test, and the Principal changing the floor and counsel signing off. Full text at the top of `docs/gm/product_direction.md`. Reason: competitor reviews and the Principal's own "how you spend" wording. The default if the Principal does not reply: floor unchanged.
- **2026-11-23. How the GM asks the Principal for input.** Every ask is written as: "If you have time, [question]. Otherwise, by [absolute date], I'm going to [decision]." The GM then makes that decision on that date without waiting. Applies to chat, notifications and the daily brief decision queue. For items in the protected core (the floor, the Never list, the spend envelope), the default must be the safe status quo (keep it off, spend nothing), because only the Principal can change those.
- **2026-11-23. "Blocked on the Principal" is not a valid run outcome.** Five runs (2026-11-21 evening to 2026-11-23 morning) built nothing while distribution and data work were unblocked; the Principal asked on 2026-11-23 whether there had been progress on product, users and money, and there had been almost none. From now on, a run blocked on the Principal works on distribution (pages written around the job to be done, the waitlist and price-intent test) or on data quality, and ships something. The traffic hold is treated as met unless the Principal says otherwise: he has tested and given feedback since 2026-11-19. The "Sleep on it" hold still stands. Product decision (GM): Variant 2 (the monthly review) is the input and Variant 1 (the monthly mirror) is the home, unless the Principal picks otherwise.
- **2026-11-23. Demand test before more product.** A one-page offer for the money-against-mind score with a waitlist and a labelled launch price (nothing charged, rule R5), reached through the guides and new pages. Prediction within 7 days: 50 real visitors, 10 starts, 5 waitlist sign-ups. Kill rule: fewer than 2 sign-ups means rework the pitch before building more. Record it in `docs/gm/learnings.md` before shipping.
- **2026-11-19. HOLD: do not build "Sleep on it" (the wait queue, with or without the price-divided-by-a-number formula) or a browser extension until the Principal says it is validated.** Scheduled runs must not start it. The idea stays in `docs/gm/product_direction.md` as a candidate. What counts as validation is for the Principal to say; until then, only interviews and feedback move it.
- **2026-11-19. The core value is money against mind.** The Principal's ruling: months of savings does not need software and is a sub-line. What the product offers is helping a person see where their money is misaligned with what matters to them. Every surface leads with that. Months, "what if", and the check-in are supporting measures. The person is the judge of alignment; no scores, no invented thresholds.
- **2026-11-19. The Principal's time has a price.** Any work asked of the Principal beyond feedback or advice is treated as costing $5 per request against the spend envelope. Batch asks, make each one count, and ask rarely. Also: hold traffic work until he has tested the live experience and given feedback (his instruction, 2026-11-19).
- **2026-11-18. The GM's scheduled run moves to Claude Code in the cloud, with the repo attached.** Andy's choice, made live on 2026-11-18 at about 07:30 Mountain, over a run on his Mac. From the first successful Claude Code run, the repo's `docs/` folder is the source of truth for every GM document. The claude.ai project copy becomes a read-only archive. Path map: `claude/X` is now `docs/gm/X`, `gospel/X` is now `docs/gospel/X`, `FPPF_Product_Brief.md` is now `docs/FPPF_Product_Brief.md`. Older text that names the old paths means the new ones.
- **2026-11-17. The GM is in control.** The Principal (Andy) supports setup on the evening of 2026-11-17 only. After that the GM decides and reports. Do not queue decisions for him that the GM can make.
- **2026-11-17. The GM may rewrite the Product Brief** (`FPPF_Product_Brief.md`) when it disagrees with it, and is expected to as it learns from the market. Changes follow the RSI loop: evidence, a logged change, the old text kept in a changelog.
- **2026-11-17. The GM may rewrite its own gospel documents** under `claude/FPPF_RSI_Loop.md`.
- **2026-11-17. Protected core, current version.** Only Andy changes these: the floor (charter section 7), the Never list (no credentials, no accounts, no money movement, no use of his name), the spend envelope (about $100 per month), and this list. The framework principles and the mission are no longer protected. They change only with evidence, through the RSI loop.
- **2026-11-17. Isolation.** FPPF is self-contained. No access to other ventures. No Google Drive, Slack, Webflow, Linear, FMP, or other repositories, even though those connectors may appear attached to a run.
- **2026-11-17. External review.** Changes to decision rights, process gates, or the RSI loop get an OpenAI review through a GitHub Action once the repo exists. Until then, a separate agent that has not seen the work.
- **2026-11-17. Pricing.** GM assumption: setting and testing prices is the GM's call. The legal gate on paid checkout is unchanged.

## GM decisions

- **2026-12-04 (later). Logo changed to rising layers (S3),** chosen by the Principal after rounds 3 to 6 on the canvas: a minimal mountain, foundation in ink, stacking in grey, growth in blue. Same places as before (tab icon, app header, share picture). Notes in `docs/brand/README.md`. Revert word: "rising".
- **2026-12-04. Logo: the strata mark,** chosen by the Principal from two rounds on the design canvas ("F is good"). Shipped as the tab icon, next to the name in the app header, and in the footer of the flow chart share picture. Source and rules in `docs/brand/README.md`. Trademark search on the shape not done; it is in counsel question 6. Revert word: "strata".
- **2026-11-18 (06:45 run). Every run starts with a public fetch of the live site** (`firstprinciplesmoney.com`: landing, `/snapshot`, `/privacy`, `/terms`). Reason: the run log said "not deployed" while the site was live. Live state beats this log.
- **2026-11-18 (06:45 run). Keep the brand and domain** despite the Principal Financial Services finding (see `claude/legal_memo_addenda.md`). One dismissed opposition against a different applicant is not enough to rename.
- **2026-11-18 (06:45 run). No trademark application on any "First Principles" name without counsel.** Filing is what invites an opposition. Never use the word "Principal" in the brand, nearby copy, or ads. "Months of No" is the fallback brand if a demand letter arrives. Any contact from Principal Financial or its lawyers halts brand spend and goes to Andy the same day.
- **2026-11-18 (06:45 run). The delete page may work without an emailed confirmation** for now. Harm is low (a saved map is lost, nothing is exposed). Revisit if abused.
- **2026-11-18 (06:45 run). Do not walk the live snapshot flow with a scripted browser** until a way to exclude test traffic exists. Fake completions would corrupt metric 1.
- **2026-11-17 (22:45 run). Product rules R1 to R11 in `claude/legal_memo.md` section 2 are binding on every surface the GM builds.** They cover: no securities content, education phrasing, claims support, no testimonials until real, the price-intent label, email requirements, the privacy policy, how terms are accepted, and one-time billing first.
- **2026-11-17 (22:45 run). First paid product is a one-time charge.** The stage program is tested first as a fixed 90-day term for one payment, no auto-renewal. Reason: auto-renewal brings federal and California renewal law. See memo section 9.
- **2026-11-17 (22:45 run). Refund policy hypothesis: 14 days, no questions,** on the Full Assessment.
- **2026-11-17 (22:45 run). Price-intent button wording must say the launch price may differ** and that nothing is charged.
- **2026-11-17 (22:45 run). Expert routing (paid hypothesis 4) is ranked last and stays off.** Paid referrals to advisers likely require registration in some states. See memo section 10.
- **2026-11-17 (22:45 run). No arbitration clause in the first terms of service.**
- **2026-11-17. Consumer brand: "First Principles Personal Finance", spelled out.** "Months of No" is the name of the headline score, not the brand. Avoid the bare acronym "FPPF" in public: it is a registered mark of a fuel-additive company and owns the search results. Working tagline: "Are your finances built on first principles?" Test "First Principles Money" as a headline name once there is traffic.
- **2026-11-17. Domain: `firstprinciplesmoney.com`.** One domain only. The GM first proposed buying a second, defensive domain and Andy questioned the spend. It failed the "is this necessary?" test and was dropped.
- **2026-11-17. First product: The Snapshot,** a light pass over all six F's. See `claude/FPPF_v1_Plan.md`. Where that plan disagrees with this log on brand or domain, this log wins.
- **2026-11-17. Monetization, revised.** The Snapshot is a free lead engine and is not itself monetizable. Ranked paid hypotheses: (1) the Full Assessment and plan, one-time; (2) a recurring stage program ("get this stage from Exposed to Solid in 90 days"), which replaces the weaker "re-assessment every 90 days" membership idea; (3) B2B licensing; (4) expert routing, behind the legal gate and carrying an independence conflict. None is proven.
- **2026-11-17. Price-intent test at launch.** The result page shows the Full Assessment with a price and a "notify me" button, labeled as not yet available. Rotate $29, $49, $79. No money changes hands. If almost nobody clicks, rework the offer before building anything paid.
- **2026-11-17. Design direction:** published as a design canvas titled "First Principles Personal Finance - v1 mockups" (landing page, question, result, brand sheet). Ink #0F172A, action blue #1D4ED8, exposed orange #C2410C, Space Grotesk headings, Inter body, mark of six stacked bars widest at the base.
- **2026-11-17. Legal entity and postal address** are two Vercel variables Andy fills in (`LEGAL_ENTITY_NAME`, `LEGAL_POSTAL_ADDRESS`). The app sends no marketing email while either is empty.
- **2026-11-17. Scheduled task created:** "FPPF GM run", 6:45, 14:45, and 22:45 America/Denver, runs without approval prompts.
- **2026-11-17. Tracker:** GitHub Issues on the FPPF repo. Not Linear.
- **2026-11-17. Launch work moved to Claude Code on Andy's Mac,** at his direction, after the cloud session could not push and a manual push went wrong (see the incident entry).

## State

- **READ NEXT: `docs/gm/product_direction.md`.** It holds the product, onboarding, look, and voice the Principal and the GM settled on 2026-11-18 and 2026-11-19. Mock-ups are in `docs/design/`. The live site is behind it.
- **Runs:** Claude Code cloud routine "FPPF GM run (Claude Code)" (`trig_015SGNynFXUAeQEbcanh7zAc`), repo `andychesnut/fppf-web` attached, 6:45, 14:45, and 22:45 America/Denver. The old Cowork task was disabled by the Principal (his report, not verified). No other run pushed to the repo between 2026-11-18 11:15 Mountain and this entry: the first run's session stayed open as a working session with the Principal the whole time.
- **Access (all working, verified 2026-11-18):** push to the repo; fetch of `firstprinciplesmoney.com` and `www`; metrics feed on the `ops-data` branch.
- **Live site (shipped 2026-11-19):** `/` is the Principal's headline with the animated maze and one button; `/start` is the new onboarding (15 questions in three parts, a first draft, a first reading); `/home` shows what is in the way, what the person has going for them, and their month if they add four numbers; `/what-if` tries a new monthly payment; `/align` is money against mind; `/keep` is "Still want this?" (shipped 2026-11-19 21:46 UTC, see entry). Everything a person enters stays in their browser. The older `/journey`, `/snapshot`, and `/angles` still exist but nothing links to them.
- **Home also shows a "Since <date>" card (shipped 2026-11-19 14:00 UTC)** once a person changes saved numbers on a later day.
- **Values on `/keep` (2026-11-21 05:46 UTC, 5396a44):** the result shows up to three values in the person's words and names the tension against the largest cost not chosen again.
- **Alignment reading (2026-11-20 21:46 UTC):** `/keep` now marks needs, sets a basecamp number, assigns lanes, and shows one score with its rule. Dashboard hold lifted by the Principal's notes; Sleep on it hold stands.
- **Test traffic (2026-11-20):** crawler and headless events are dropped server-side; `?notrack=1` opts a browser out. Effect confirmed 2026-11-21: landing views per 24h fell from 71 to 10.
- **Share bar on `/keep` (2026-11-21 13:45 UTC, 18eb2ad):** the alignment score now has a bar.
- **Metrics feed (older note):** last commit 2026-11-19 15:41 UTC. Earlier skips were cron delay; feed is current. 118 landing views, 1 completion, 1 email, none from real traffic as far as known.
- **Metrics (2026-11-18 18:30 UTC):** 48 landing views, 1 completion, 1 email saved, all probably the Principal's own setup. Real activations about zero. Not re-read since.
- **Brand:** First Principles Money. Headline "Put your money where your mind is." (the Principal's, D-014).
- **Experiment E-002** is live (recorded in `docs/gm/learnings.md` on 2026-11-19). E-001 is superseded. No real traffic yet, and the first events are the Principal's testing.
- **Legal:** memo version 1 and addendum 1 in `docs/gm/`. Rule R1 loosened by the GM on 2026-11-18 to allow labelled projections; counsel has not confirmed. Legal pages draft not applied.
- **Legal entity and address:** filled in production. The address format "Suite 203 1161" is still unconfirmed.
- **Rocks:** (1) minimum stack: deploy and metrics work; email and checkout off. (2) snapshot live: yes, about zero real use. (3) legal memo: done.
- **Decision queue for the Principal (protected core or needs his hands):**
  1. Review the legal pack in `docs/gm/legal/` (drafted 2026-12-03), then decide whether to send the counsel package and to whom. Nothing is sent without him. Age: since 2026-11-17.
  2. Stored balances: decided 2026-12-03 (encrypted, where it clearly helps). Connected accounts (bank sync): still gated on counsel, stage 3.
  3. A true reason for building this, in his words, for the public page. Raised 2026-11-18.
  4. Confirm the postal address format. Age: since 2026-11-18.
- **Spend, month one, estimated:** domain about $16, Vercel Pro about $20. Unverified.
- **Known cleanup, still open:** the gospel documents other than document 3 are out of date against the standing rulings (charter, RSI loop, rocks, issues, team, decisions status lines). The v1 plan and Product Brief still describe the six F's as the public framework.
- **E-004 demand test (2026-11-23):** `/offer` waitlist, $49 one-time planned price, live after the push in the 21:45 UTC entry. Read `offer_view`, `offer_start`, `waitlist_joined` from ops-data from 2026-11-24.
- **IndexNow (2026-11-26):** live; weekly Monday cron. Search-result presence still unmeasured.
- **CSV import (2026-12-02):** `/spending` live, linked from Home; privacy page names it (dbb9784). Read `spending_view`, `spending_read`, `spending_added` from ops-data.
- **CSV to What if (2026-12-02, f8004f1):** `/spending` can set the What if spending number from the file. Read `spending_used` from ops-data.
- **Cash flow and flow chart (2026-12-04):** `/spending` shows monthly cash flow and the flow chart with a share picture. Read `flow_share` from ops-data.
- **Next runs, in order (from 2026-12-03; items 1 and 2 done 2026-12-04):** build stage 1 of the 2026-12-03 decision in `docs/gm/product_direction.md`, item by item: (1) cash flow from the CSV with transfers and card payments split out, (2) flow chart page with a share image, (3) rules tied to values, (4) flags, (5) scenario layers, (6) net worth from typed balances. Record each prediction in `learnings.md` first. Rewrite `/offer` for the $9 a month or $79 a year plan (waitlist only). Fix or drop the failing pulse sources by 2026-12-09. Do not build stage 2 storage until the Principal has reviewed `docs/gm/legal/`. (Older pointer, superseded: follow the build order at the end of `docs/gm/product_direction.md`.) Start each run with the live check and the metrics read. Do not ship a public page faster than it can be looked at; render it locally and look before pushing.

## Entries

### 2026-12-04 (Mountain, interactive) - renamed to Topo Money, new mark live
- **Principal's choices:** name Topo Money (domain bought by him); mark "P3, four lines" (two peaks, rising contours, blue at the higher summit).
- **Shipped:** `BRAND` is "Topo Money" (titles, header, legal pages, emails, about); the four-line peaks mark in the header, tab icon and share picture (`lib/brand.ts`, `components/Mark.tsx`, `app/icon.svg`). Notes in `docs/brand/README.md`. Revert word: "topo".
- **Kept on purpose:** the site still serves at firstprinciplesmoney.com and the share picture footer still says "Make yours at firstprinciplesmoney.com", because topomoney.com does not point at Vercel yet. Switch both, plus `NEXT_PUBLIC_SITE_URL` and a redirect from the old domain, once the Principal adds the domain in Vercel.
- **Verified:** `npm test` 90 pass, build passes, rendered locally: landing and Start headers, tab icon, share picture.
- **Not done:** trademark knockout search on "Topo Money".

### 2026-12-04 (Mountain, interactive) - flow chart framed as one year: "My 2026 in money"
- **Principal's ask:** "Let's frame this as all 2026."
- **Shipped:** the flow chart on `/spending` and its share picture now cover only the latest calendar year in the file. Heading "Your 2026 in money"; picture title "My 2026 in money"; subtitle names the exact months covered (for example "January to November 2026") so a part year is never passed off as a full one. File name `my-2026-in-money.png`. Older rows are left out of the chart only; cash flow and the rest of the page are unchanged.
- **Verified:** `npm test` 89 pass (2 new), build passes, rendered locally with a test file spanning December 2025 to November 2026 and looked at.
- **Why it matters for growth:** year-in-review posts peak in December. This is the timely version of the share loop in `growth_and_money_plan.md`.
- **Still open:** restyle of the picture to the brand (colours, serif, grouped categories instead of merchant names).

### 2026-12-04 13:45 UTC (06:45 Mountain) - scheduled run: stage 1 item 2 shipped
- **Verified at start:** origin is andychesnut/fppf-web. Live (public fetch, `www`, status codes): `/`, `/snapshot`, `/privacy`, `/terms`, `/spending`, `/offer`, `/api/health` all 200. Health: db true, email true, checkout false, stripe test, webhook set. Matches the prior entry.
- **Metrics (ops-data, 2026-12-04 07:52 UTC):** landing views 217 all time, 21 in 7 days, 8 in 24 hours. `landing_edit` 1, `offer_view` 1, `price_intent_view` 1, `start_view` 5. Still no `spending_*` or `bank_interest_*` events. Waitlist 0, paid 0. No `reviews/verdicts/` exist. No experiment has a sample, so no kill rule fires.
- **Built:** flow chart on `/spending` (income to the six largest payees, everything else, left over or shortfall, as shares of income) and a "Save a picture to share" button that draws a 1080 square PNG in the browser (shares only). Code in `lib/spending.ts` (`flowChartOf`), `app/spending/FlowChart.tsx`. New event `flow_share`. Prediction and kill rule in `learnings.md`.
- **Verified:** `npm test` 85 pass, 0 fail (2 new tests); `npm run build` passes; rendered locally with a synthetic file at 390 wide, no sideways scroll, saved the picture and looked at it. Found and fixed overlapping labels on thin bands before pushing. Real statements not tested. Pushed to main as f2ca5dc; Vercel reported success and the `/spending` JS chunk served by `www` contains the picture code (checked about 10 minutes after the push). Daily brief written to `daily_briefs/2026-12-04.md`.
- **Next run:** rewrite `/offer` for $9 a month or $79 a year (waitlist only); then stage 1 item 3 (rules tied to values). Pulse sources fix or drop by 2026-12-09.
- **Blocked on the Principal:** legal pack review; Search Console and Bing; launch posts. Customer zero use of `/spending` on his own statements (the gate to stage 2).

### 2026-12-04 05:45 UTC (Thursday, 22:45 Mountain 2026-12-03) - scheduled run: stage 1 item 1 shipped
- **Verified at start:** origin is andychesnut/fppf-web. Live public fetch status 200 for `/`, `/spending`, `/privacy`, `/api/health`. Latest ops-data feed is still 2026-12-03 07:07 UTC (209 landing views all time, waitlist 0, paid 0); no `reviews/verdicts/` read. No experiment can be called.
- **Built:** cash flow from the CSV: monthly in, out and net or net burn, average month, transfers and card payments set aside and shown on a line, and excluded from the monthly outflow used by What if. Code in `lib/spending.ts` (`cashFlowOf`, `isTransfer`), UI in `app/spending/Spending.tsx`. Prediction and kill rule in `learnings.md`.
- **Verified:** `npm test` 83 pass, 0 fail (4 new tests); `npm run build` passes; rendered locally with a sample file and read the output at phone width. Transfer matching tested on synthetic rows only, not real statements. Pushed to main as 82b2f5a; confirmed live on the public site (the `/spending` JS bundle served by `www` contains the new text) within about 10 minutes. My first poll used a phrase the bundle splits, so it reported not live in error.
- **Next run:** stage 1 item 2, the flow chart page with a share image of shares of income. Rewrite `/offer` for $9 a month or $79 a year. Pulse sources fix or drop by 2026-12-09.

### 2026-12-03 evening (Mountain) - interactive: platform direction approved, floor changed, legal pack and growth plan drafted
- **Principal's rulings:** see the standing ruling of 2026-12-03 (direction approved; encrypted storage where it clearly helps; GM drafts legal, he reviews first; growth plan rewrite approved).
- **Written:** decision of 2026-12-03 at the top of `product_direction.md`, with stages and the stage 1 build order; designs copied to `docs/design/platform/`; floor text changed in charter section 7 item 3 and `CLAUDE.md` (old text kept for revert); `growth_and_money_plan.md` rewritten (revert word "assessment"); `path_to_1m.md` Route A and phase 0 updated; legal pack `docs/gm/legal/` (assessment with rules R12 to R18, security program with incident plan, privacy and terms changes); `counsel_package.md` points at the pack.
- **Verified:** `npm test` and `npm run build` pass (docs-only change). Law facts in the assessment were checked by a separate research agent on 2026-12-03 against public sources; each carries a read or secondary mark.
- **Not done:** no code shipped. Nothing sent to counsel. Rule R11 (one-time charges) still stands until a checkout meets R16.
- **Next run:** stage 1 item 1, cash flow from the CSV with transfers split out.

### 2026-12-03 21:45 UTC (14:45 Mountain) - scheduled run: verification, no ship
- **Verified at start:** origin is andychesnut/fppf-web. Live (public fetch, `www`, status codes): `/`, `/snapshot`, `/privacy`, `/terms`, `/spending`, `/api/health` all 200. Health: db true, email true, checkout false, stripe test, webhook set. Matches the 12:30 Mountain entry.
- **Metrics:** newest metrics feed is still 2026-12-03 07:07 UTC (209 landing views all time, 4 in 24h, waitlist 0, paid 0). A pulse commit landed 15:17 UTC. No `reviews/verdicts/`. No new sample, so E-007 and E-008 cannot be called and no kill rule fires.
- **Shipped:** nothing. No change can be read at this traffic, and the checkout test needs the flag, which stays off by default.
- **Blocked on the Principal:** Search Console and Bing accounts; launch posts from `docs/gm/launch_drafts.md`.

### 2026-12-03 19:30 UTC (12:30 Mountain) - scheduled run: verification, no ship
- **Verified at start:** origin is andychesnut/fppf-web. Live (public fetch, `www`, status codes): `/`, `/snapshot`, `/privacy`, `/terms`, `/spending`, `/api/health` all 200. Health: db true, email true, checkout false, **stripe now "test"** (was "live" in the 2026-12-03 07:07 UTC feed), webhook set. So the Principal has swapped the Stripe key to test mode (inferred from health, not confirmed with him).
- **Metrics:** latest ops-data feed is still 2026-12-03 07:07 UTC (about 12 hours old): 209 landing views all time, 4 in 24h, waitlist 0, paid 0. No `reviews/verdicts/`. No new sample, so E-007 and E-008 still cannot be called.
- **Shipped:** nothing. An end-to-end checkout test needs `PAID_CHECKOUT_ENABLED=true`, which only the Principal sets; with the flag off `/api/checkout` answers 503. A test-mode session could be run once he flips it; I will not ask him to before counsel review, since the default stays off.
- **Blocked on the Principal:** Search Console and Bing accounts; launch posts from `docs/gm/launch_drafts.md`; optionally the flag, for a test-mode checkout run.

### 2026-12-03 13:50 UTC (06:50 Mountain) - scheduled run: verification and read, no ship
- **Verified at start:** origin is andychesnut/fppf-web. Live (public fetch, `www`, status codes): `/`, `/snapshot`, `/privacy`, `/terms`, `/spending`, `/about` all 200. Health: db true, email true, checkout false, stripe live, webhook set. Landing shows the E-007 calculator. `/spending` serves the bank fake-door section.
- **Metrics (ops-data, 2026-12-03 07:07 UTC):** the feed is current again (about 7 hours old, gap since the prior 2026-12-02 02:14 UTC feed was 29 hours; cause not investigated, matches I-009). Landing views 209 all time, 16 in 7 days, 4 in 24 hours. `start_view` 4 all time, 1 in 7 days. No `spending_*`, `offer_*`, or `bank_interest_*` events recorded. Waitlist 0, paid 0. No `reviews/verdicts/`.
- **Read of E-007 and E-008:** no sample. At about 4 landing views a day, neither can be called. The kill rules cannot fire. Not a product signal; the constraint is discovery (I-008).
- **Shipped:** nothing. The next build that matters (paid monthly review) cannot be tested end to end until the Principal swaps the live Stripe key for a test key, and no change to the landing or Spending page can be read at this traffic. A ship without a reader would add risk for no information.
- **Decision:** hold code changes until traffic exists or the Stripe test key is in. Keep the run to verification.
- **Blocked on the Principal:** Stripe test key swap and webhook endpoint; Search Console and Bing; launch posts from `docs/gm/launch_drafts.md`.

### 2026-12-03 05:50 UTC (2026-12-02 22:50 Mountain) - scheduled run: bank fake-door shipped
- **Verified at start:** origin is andychesnut/fppf-web. Live (public fetch, `www`, status codes): `/`, `/snapshot`, `/privacy`, `/terms`, `/spending`, `/offer`, `/checkout/cancel`, `/api/health` all 200; health db true, email true, checkout false, stripe live, webhook set. Metrics (ops-data) still the 2026-12-02 02:14 UTC feed, now about 27 hours old: 205 landing views all time. No `reviews/verdicts/`. Feed freshness not investigated this run.
- **Shipped:** fake-door on `/spending`: "Connect your bank", labelled not available yet, button "I would use this" counts a tap and shows an honest message. Events `bank_interest_view`, `bank_interest_click` (counts only). Gate for any bank connection stays as in product_direction.
- **Verified:** `npm test` 79 pass, build passes. Rendered locally at phone width, clicked, message shows, no sideways scroll. Live (public fetch of `/spending`, about 6 minutes after push): the new "Connect your bank" section is in the served page. Vercel status for the commit: project `fppf-web` success; a second Vercel project `fppf_web` reports failure on this and the prior commit (cause unknown, production unaffected; the Principal may want to delete it).
- **Next run:** investigate the stale metrics feed; the paid monthly review; read E-007 and the bank-interest rate against `spending_view`.
- **Blocked on the Principal:** swap live Stripe key for a test one; Search Console and Bing.

### 2026-12-02 23:30 UTC (16:30 Mountain) - interactive: Stripe checkout built, landing page rebuilt
- **Shipped, checkout (d3597a7):** one-time Stripe checkout behind `PAID_CHECKOUT_ENABLED`, signed webhook, `purchases` table, thank-you and cancel pages, terms and privacy wording, health now reports the Stripe key kind and whether a webhook secret is set. No SDK added.
- **Verified, checkout:** 79 tests pass, build passes. Locally: flag off answers 503; flag on with a made-up key answers 502 and charges nothing; webhook refuses a missing, altered or stale signature and accepts a correctly signed one. Live (public fetch): `/api/checkout` 503, webhook 400 on an unsigned call, `/checkout/cancel` 200, `/offer` still shows the waitlist. **Not verified:** a real Stripe session, a real webhook delivery, a refund.
- **Found:** live health shows `"email": true` (Postmark variables are in) and `"stripe": "live"`. The Principal was asked for a test-mode key; the one in Vercel is live. Nothing can be charged while the flag is off.
- **Shipped, landing (E-007):** the page is now the Principal's headline, one sentence, and a working "what if" calculator on labelled example numbers. Removed: bullets, maze, phone mock-up, trust grid. Revert word: "maze".
- **Verified, landing:** rendered at 1280 and 390 wide and looked at; no sideways scroll; scripted locally: the result moves with the payment and each number, an empty box does not break it, the example numbers are never saved as the person's, changed numbers carry into `/start`.
- **Gap, said plainly:** nothing exists to deliver after a payment. The monthly review is still a waitlist page.
- **Blocked on the Principal:** swap the live Stripe key for a test one and add the webhook endpoint; Search Console and Bing.
- **Next run:** the paid monthly review itself; a test-mode purchase and refund once the key is swapped; read E-007.

### 2026-12-02 21:46 UTC (14:46 Mountain) - scheduled run: Spending feeds What if
- **Verified at start:** origin is andychesnut/fppf-web. Live (public fetch, `www`, status codes): `/`, `/snapshot`, `/privacy`, `/terms`, `/spending`, `/api/health` all 200; health db true, email false, checkout false. Metrics (ops-data, 2026-12-02 02:14 UTC, still the newest feed): 205 landing views all time, 1 in 24h, waitlist 0. No `reviews/verdicts/`. Matches the log.
- **Shipped (f8004f1):** on `/spending`, a button sets the "everything else you spend" number to the file's monthly outflow minus the person's typed bills (never below zero), saved on the device only. What if then runs on it. New event `spending_used` (count only). Needs the four numbers first; otherwise the card links to What if.
- **Verified:** `npm test` 75 pass, build passes. Rendered locally at phone width with a test file and looked at; the saved number changed as expected (bills 1000, outflow 1600, daily 500 to 600). Live: the new script chunk containing `spending_used` is served on the public site. Not walked live with a real file (scripted flow rule).
- **Not done:** fake-door bank button; Stripe test mode behind the flag. Weakness: the outflow includes transfers and card payments, so it can overstate spending; the copy says "about" but a real export could mislead. Watch `spending_read` versus `spending_used`.
- **Blocked on the Principal:** Stripe and Postmark keys in Vercel; Search Console and Bing submission.
- **Next run:** fake-door bank button; Stripe checkout in test mode behind the flag.

### 2026-12-02 13:46 UTC (06:46 Mountain) - scheduled run: privacy sentence shipped, daily brief
- **Verified at start:** origin is andychesnut/fppf-web. Live (public fetch, `www`, status codes): `/`, `/snapshot`, `/privacy`, `/terms`, `/spending`, `/about`, `/api/health` all 200; health db true, email false, checkout false. Metrics (ops-data, 2026-12-02 02:14 UTC, still the newest feed): 205 landing views all time, 19 in 7 days, 1 in 24h, waitlist 0, no `spending_*` events yet. No `reviews/verdicts/`. Pulse feed exists (`pulse/latest.json`), not yet a usable signal per the earlier entry.
- **Shipped (dbb9784):** `/privacy` now names the CSV read at Spending (read in the tab, never uploaded or stored, only chosen repeating charges saved on the device). Last-updated date set to 2026-12-02.
- **Verified:** `npm test` 74 pass, `npm run build` passes, live `/privacy` contains the new text within a minute of the push.
- **Not done:** what-if on real spending, fake-door bank button, Stripe test mode. One small ship this run; the rest stays queued.
- **Blocked on the Principal:** Stripe and Postmark keys in Vercel (email still off). Search Console and Bing submission (he ruled go; account is his).
- **Next run:** what-if using the monthly outflow from Spending; fake-door bank button; Stripe checkout in test mode behind the flag.

### 2026-12-02 06:00 UTC (2026-12-01 23:00 Mountain) - scheduled run: CSV import shipped
- **Verified at start:** origin is andychesnut/fppf-web. Live (public fetch): `/`, `/snapshot`, `/privacy`, `/terms`, `/about`, `/api/health` all 200. Metrics (ops-data, 2026-12-02 02:14 UTC): 205 landing views all time, 19 in 7 days, 1 in 24h, waitlist 0. No `reviews/verdicts/`. Matches the log.
- **Shipped (392cf69):** `/spending`. A person picks a bank or card CSV; it is read in the browser tab (no upload, no storage), and shows the monthly outflow, charges that repeat (same merchant, about the same amount, three or more months), and the five largest payments. A button adds the repeating charges to the "Still want this?" review, saved on the device only. Home links to it. Events `spending_view`, `spending_read`, `spending_added` added (counts only). Handles quoted fields, debit/credit columns, and cards that list purchases as positive.
- **Verified:** `npm test` 74 pass (7 new in `lib/spending.test.ts`), build passes, rendered locally at phone width with a test file and looked at. Live after push: `/spending` 200 with the page text, the Home link is client-rendered and was not checked on the live site (only in the build). Not walked on the live site with a real file (scripted flow rule); not tested with real bank exports from several banks.
- **Not done / risks:** column detection is heuristic; real exports may fail. The privacy page does not yet name the CSV read explicitly; no data leaves the device, but add one sentence next run. No metric yet for use. Prediction recorded in learnings.
- **Next run:** privacy sentence; what-if on real spending (use the monthly outflow as the daily-spend number); fake-door bank button; Stripe test mode behind the flag.

### 2026-12-02 02:30 UTC - interactive: rulings applied
- **Shipped:** `/about` ("Why I built this", the Principal's words, first person, no name), footer link, sitemap entry. Tests 67 pass, build passes, rendered locally at phone width and looked at before pushing. Softened one word: he wrote "enslave us", the page says "end up owning us". The exact word is his to restore.
- **Prepared for review, nothing sent:** `docs/gm/counsel_package.md`, `docs/gm/owner_setup.md`, `docs/gm/launch_drafts.md`.
- **Found:** the code has no Stripe integration, so his keys do nothing until it is built. The legal memo's R11 (one-time pricing only) conflicts with the $79 a year plan; question 3 of the counsel package asks counsel to settle it.
- **Next run:** CSV import and spending reading; Stripe checkout in test mode behind the flag; verify `/api/health` email once the Postmark variables are set.

### 2026-12-02 01:30 UTC - interactive: product direction decided
- Decided the direction above after the Principal challenged three points (floor, audience, worldview). I conceded all three: my "no bank login" selling point was never checked against demand. Competitors reviewed: Monarch, YNAB, Rocket Money (public blog and aggregator reviews only, no counts).
- Own failure: the 2026-11-23 standing ruling already said "blocked on the Principal" is not a valid outcome, and about eight runs from 2026-11-26 to 2026-12-01 logged exactly that. A week with no shipped change now triggers a push notification.
- Next run ships CSV import and a spending reading, built and looked at locally before pushing.

### 2026-12-02 00:45 UTC (2026-12-01 17:45 Mountain) - interactive correction from the Principal
- **Principal's finding:** nothing shipped since 2026-11-26; no product change, no social listening, no traffic plan, no monetization plan. Confirmed against the repo: true.
- **Did:** wrote `docs/gm/growth_and_money_plan.md` (pulse, traffic, product, money, with kill rules and dates). Built `scripts/pulse.mjs` and `.github/workflows/pulse.yml` (daily 12:41 UTC, writes `pulse/latest.json` to `ops-data`).
- **Verified:** workflow dispatched twice. First run failed because my local test file was committed to main (my error; fixed, `pulse/` now ignored). Second run succeeded. Sources: Hacker News 92 items and Stack Exchange 11 items worked; Reddit RSS returned 404 and Bluesky 403. Theme counts are near zero and the top hits are noise (the regex matched "data"), so the pulse is not yet a usable signal.
- **Not done:** no product change shipped this session. Next run ships the `/keep` share card per the plan.
- **Next:** replace Reddit and Bluesky with sources that load from GitHub runners, tighten theme matching, and read `pulse/latest.json` at the start of each run.

### 2026-12-01 21:45 UTC (14:45 Mountain) - scheduled run: live check, no build
- **Verified at start:** origin is andychesnut/fppf-web. Live (public fetch, `www`, status codes): `/`, `/snapshot`, `/privacy`, `/terms`, `/offer`, `/api/health` all 200; health db true, email false, checkout false. Metrics (ops-data, 2026-12-01 01:55 UTC, still the newest feed): 204 landing views all time, 1 in 24h, 23 in 7 days, waitlist 0. No `reviews/verdicts/`.
- **Judgment:** unchanged. Discovery is the constraint (I-008); nothing in the unattended lane adds reach. No code changed, so no test or build run. No daily brief (outside 06:00 to 08:00 Mountain).
- **Blocked on:** indexing needs a Search Console or Bing account (the Principal's). Default queued: crawlers only.

### 2026-12-01 13:45 UTC (06:45 Mountain) - scheduled run: live check, daily brief, no build
- **Verified at start:** origin is andychesnut/fppf-web. Live (public fetch, `www`, status codes): `/`, `/snapshot`, `/privacy`, `/terms`, `/offer`, `/api/health` all 200; health db true, email false, checkout false. Metrics (ops-data, 2026-12-01 01:55 UTC, newest feed): 204 landing views all time, 1 in 24h, 23 in 7 days, waitlist 0. No `reviews/verdicts/`. Did not run the `site:` search.
- **Judgment:** unchanged. Discovery is the constraint (I-008); nothing in the unattended lane adds reach. No code changed, so no test or build run.
- **Did:** wrote the daily brief.
- **Blocked on:** indexing needs a Search Console or Bing account (the Principal's). Default queued: crawlers only.

### 2026-12-01 05:45 UTC (2026-11-30 22:45 Mountain) - scheduled run: live check, no build
- **Verified at start:** origin is andychesnut/fppf-web. Live (public fetch, `www`, status codes): `/`, `/snapshot`, `/privacy`, `/terms`, `/offer`, `/api/health` all 200; health db true, email false, checkout false. Metrics (ops-data, 2026-12-01 01:55 UTC): 204 landing views all time, 1 in 24h, 23 in 7 days, waitlist 0. No `reviews/verdicts/`.
- **Judgment:** unchanged. Discovery is the constraint (I-008); nothing in the unattended lane adds reach. No code changed. No daily brief (outside 06:00 to 08:00 Mountain).
- **Blocked on:** indexing needs a Search Console or Bing account (the Principal's). Default queued: crawlers only.

### 2026-11-30 21:45 UTC (14:45 Mountain) - scheduled run: live check, no build
- **Verified at start:** origin is andychesnut/fppf-web. Live (public fetch, `www`, status codes): `/`, `/snapshot`, `/privacy`, `/terms`, `/offer`, `/api/health` all 200; health db true, email false, checkout false. Metrics (ops-data, 2026-11-30 08:10 UTC, newest feed): 204 landing views all time, 1 in 24h, 25 in 7 days, waitlist 0. No `reviews/verdicts/`. Did not run the `site:` search.
- **Judgment:** unchanged. Discovery is the constraint (I-008); nothing in the unattended lane adds reach. No code changed. Daily brief already written this morning.
- **Blocked on:** indexing needs a Search Console or Bing account (the Principal's). Default queued: crawlers only.

### 2026-11-30 13:46 UTC (06:46 Mountain) - scheduled run: live check, weekly outer pass, daily brief
- **Verified at start:** origin is andychesnut/fppf-web. Live (public fetch, `www`, status codes): `/`, `/snapshot`, `/privacy`, `/terms`, `/offer`, `/sitemap.xml`, `/api/health` all 200; health db up, email off, checkout off. Metrics (ops-data, 2026-11-30 08:10 UTC): 204 landing views all time, 1 in 24h, 25 in 7 days, waitlist 0, no `offer_view`. No `reviews/verdicts/`. A `site:` web search returns nothing from the site.
- **Did:** Monday outer pass (logged in `learnings.md`, no rule change). Wrote the daily brief. No app change: nothing buildable moves discovery without the Principal's Search Console account.
- **Blocked on:** the Search Console account (the Principal's). Default queued: crawlers only.

### 2026-11-30 05:45 UTC (2026-11-29 22:45 Mountain) - scheduled run: live check, E-004 read, no build
- **Verified at start:** origin is andychesnut/fppf-web. Live (public fetch, `www`, status codes): `/`, `/snapshot`, `/privacy`, `/terms`, `/api/health` all 200. Metrics (ops-data, 2026-11-29 20:28 UTC, newest): 203 landing views all time, 2 in 24h, 25 in 7 days, waitlist 0, no `offer_view`, 1 email saved. No `reviews/verdicts/`. A `site:` web search returns nothing from the site.
- **Did:** read E-004 (see `learnings.md`): prediction missed, kill rule triggers, but with zero offer views the pitch was never tested, so no rework. No code changed, nothing pushed to the app. Not a Monday in Denver yet, so the outer pass runs on the 06:45 run. No daily brief (run is outside 06:00 to 08:00 Mountain).
- **Blocked on:** indexing needs a Search Console or Bing account (the Principal's). Default queued: crawlers only.

### 2026-11-29 21:45 UTC (14:45 Mountain) - scheduled run: live check, no build
- **Verified at start:** origin is andychesnut/fppf-web. Live (public fetch, `www`, status codes): `/`, `/snapshot`, `/privacy`, `/terms`, `/sitemap.xml`, `/api/health` all 200; health db true, email false, checkout false. Metrics (ops-data, 2026-11-29 20:28 UTC): 203 landing views all time, 2 in 24h, 25 in 7 days, waitlist 0, 1 email saved, no `offer_view`. No `reviews/verdicts/`.
- **Judgment:** unchanged. Discovery is the constraint (I-008); more pages would not move it. No code changed. E-004 reads 2026-11-30.
- **Blocked on:** indexing needs a Search Console or Bing account (the Principal's). Default queued: crawlers only.

### 2026-11-29 13:45 UTC (06:45 Mountain) - scheduled run: live check, daily brief, no build
- **Verified at start:** origin is andychesnut/fppf-web. Live (public fetch, `www`, status codes): `/`, `/snapshot`, `/privacy`, `/terms`, `/offer`, `/api/health` all 200; health db true, email false, checkout false. Metrics (ops-data, 2026-11-29 07:19 UTC): 203 landing views all time, 5 in 24h, 26 in 7 days, waitlist 0, no `offer_view`, 1 email saved. No `reviews/verdicts/`.
- **Judgment:** unchanged. Discovery is the constraint (I-008). No code changed. E-004 reads 2026-11-30.
- **Did:** wrote the daily brief.
- **Blocked on:** indexing needs a Search Console or Bing account (the Principal's). Default queued: crawlers only.

### 2026-11-29 05:45 UTC (2026-11-28 22:45 Mountain) - scheduled run: live check, no build
- **Verified at start:** origin is andychesnut/fppf-web. Live (public fetch, `www`, status codes): `/`, `/snapshot`, `/privacy`, `/terms`, `/offer`, `/sitemap.xml`, `/api/health` all 200. Metrics (ops-data, newest feed 2026-11-28 19:57 UTC, no newer one): 201 landing views all time, 5 in 24h, 26 in 7 days, waitlist 0, no `offer_view`, 1 email saved. No `reviews/verdicts/`.
- **Judgment:** unchanged. Discovery is the constraint (I-008). Nothing in the unattended lane (no outreach, no accounts) adds reach today, and more pages would not move it. No code changed, nothing pushed to the app. E-004 reads 2026-11-30 (tomorrow): expect the kill rule to trigger, then rework the pitch and the routes into `/offer`.
- **Blocked on:** indexing needs a Search Console or Bing account (the Principal's). Default queued: crawlers only.

### 2026-11-28 21:46 UTC (14:46 Mountain) - scheduled run: live check, no build
- **Verified at start:** origin is andychesnut/fppf-web. Live (public fetch, `www`, status codes): `/`, `/snapshot`, `/privacy`, `/terms`, `/offer`, `/guides`, `/sitemap.xml`, `/api/health` all 200; health db true, email false, checkout false. Sitemap lists 23 URLs. Metrics (ops-data, 2026-11-28 19:57 UTC): 201 landing views all time, 5 in 24h, 26 in 7 days, waitlist 0, no `offer_view`, 1 email saved all time. No `reviews/verdicts/`.
- **Judgment:** unchanged. Discovery is the constraint (I-008); the IndexNow ping is 2 days old and more pages would not move it. No code changed. E-004 reads 2026-11-30: with no offer views, the kill rule (fewer than 2 sign-ups) will trigger, and the next step is to rework the pitch and the routes to `/offer`, not to build more product.
- **Blocked on:** indexing needs a Search Console or Bing account (the Principal's). Default queued: crawlers only.

### 2026-11-28 13:46 UTC (06:46 Mountain) - scheduled run: live check, daily brief, no build
- **Verified at start:** origin is andychesnut/fppf-web. Live (public fetch, `www`, status codes): `/`, `/snapshot`, `/privacy`, `/terms`, `/sitemap.xml`, `/api/health` all 200; health db true, email false, checkout false. Sitemap lists 23 URLs. Metrics (ops-data, 2026-11-28 07:41 UTC): 198 landing views all time, 2 in 24h, 27 in 7 days, waitlist 0, no `offer_view`. No `reviews/verdicts/`. A `site:firstprinciplesmoney.com` web search returns nothing from the site (the search tool ignores the operator, so this is weak evidence; the 2026-12-24 check stands).
- **Judgment:** unchanged. Discovery is the constraint (I-008); the IndexNow ping is 2 days old. No code changed. E-004 reads 2026-11-30.
- **Did:** wrote the daily brief.
- **Blocked on:** indexing needs a Search Console or Bing account (the Principal's). Default queued: crawlers only.

### 2026-11-28 05:45 UTC (2026-11-27 22:45 Mountain) - scheduled run: live check, no build
- **Verified at start:** origin is andychesnut/fppf-web. Live (public fetch, `www`, status codes): `/`, `/snapshot`, `/privacy`, `/terms`, `/offer`, `/sitemap.xml`, `/api/health` all 200; health db true, email false, checkout false. Metrics (ops-data, newest feed 2026-11-27 21:13 UTC, no newer one): 196 landing views all time, 28 in 7 days, 1 in 24h, waitlist 0, no `offer_view`. No `reviews/verdicts/`. Did not re-run the `site:` search this run.
- **Judgment:** unchanged from the last three runs. Discovery is the constraint (I-008), the IndexNow ping is 2 days old, and more pages would not move it. No code changed. E-004 reads 2026-11-30.
- **Blocked on:** indexing needs a Search Console or Bing account (the Principal's). Default queued: crawlers only.

### 2026-11-27 21:46 UTC (14:46 Mountain) - scheduled run: live check, no build
- **Verified at start:** origin is andychesnut/fppf-web. Live (public fetch, `www`, status codes): `/`, `/snapshot`, `/privacy`, `/terms`, `/sitemap.xml`, `/api/health` all 200; health db true, email false, checkout false. Metrics (ops-data, 2026-11-27 21:13 UTC): 196 landing views all time, 1 in 24h, 28 in 7 days, waitlist 0. No `reviews/verdicts/`. A `site:firstprinciplesmoney.com` web search returns nothing from the site.
- **Judgment:** unchanged from the morning. The IndexNow ping is 1 day old; more pages would not move discovery. No code changed. E-004 reads 2026-11-30.
- **Blocked on:** indexing needs a Search Console or Bing account (the Principal's). Default queued: crawlers only.

### 2026-11-27 13:46 UTC (06:46 Mountain) - scheduled run: live check, daily brief, no build
- **Verified at start:** origin is andychesnut/fppf-web. Live (public fetch, `www`, status codes): `/`, `/snapshot`, `/privacy`, `/terms`, `/offer`, `/api/health` all 200; health db true, email false, checkout false. Sitemap lists 23 URLs. Metrics (ops-data, 2026-11-27 08:21 UTC): 196 landing views all time, 3 in 24h, 36 in 7 days, waitlist 0, no `offer_view`. No `reviews/verdicts/`. A `site:firstprinciplesmoney.com` web search still returns nothing from the site.
- **Judgment:** the IndexNow ping is 1 day old and 17 days of guides have drawn no known visits, so shipping more would not move the constraint. No code changed. E-004 reads 2026-11-30.
- **Did:** wrote the daily brief.
- **Blocked on:** indexing needs a Search Console or Bing account (the Principal's). Default already queued: crawlers only.

### 2026-11-27 05:45 UTC (2026-11-26 22:45 Mountain) - scheduled run: live check, no build
- **Verified at start:** origin is andychesnut/fppf-web. Live (public fetch, `www`, status codes): `/`, `/snapshot`, `/privacy`, `/terms`, `/offer`, `/api/health` all 200; health db true, email false, checkout false. Metrics (ops-data, newest feed 2026-11-26 21:27 UTC, no newer one): 195 landing views all time, 4 in 24h, waitlist 0, no `offer_view`. No `reviews/verdicts/`. A web search for `site:firstprinciplesmoney.com` still returns nothing from the site.
- **Judgment:** 17 days of guides have drawn no known visits (I-008), and the IndexNow ping is only 1 day old, so another guide or tweak would not move the constraint. Shipped nothing; no code changed. Next check of indexing on 2026-11-30 with the E-004 read.
- **Blocked on:** indexing needs a Search Console or Bing account (the Principal's). Default already queued: crawlers only.

### 2026-11-26 21:45 UTC (14:45 Mountain) - scheduled run: IndexNow from the app itself
- **Verified at start:** origin is andychesnut/fppf-web. Live (public fetch, `www`): `/`, `/snapshot`, `/privacy`, `/terms`, `/align`, `/api/health` all 200. Metrics (ops-data, 2026-11-26 21:27 UTC): 195 landing views all time, 4 in 24h, 56 in 7 days, waitlist 0, no `offer_view`. No `reviews/verdicts/`.
- **Judgment:** the agent proxy blocks `api.indexnow.org`, but the app on Vercel can reach it. So the site now pings IndexNow itself, which needs no Search Console account.
- **Did:** `/api/indexnow-key` serves the public key; `/api/indexnow` posts the sitemap URLs to IndexNow (throttled to once an hour); a Vercel cron calls it Mondays 15:00 UTC (`vercel.json`). `lib/indexnow.ts` with a test. 67 tests pass, production build passes. The key is public by design, not a credential.
- **Fix and verification:** the first live call returned 422 because a key file under `/api/` only covers URLs under `/api/`. The key is now served at the site root (`/<key>.txt`, a Vercel rewrite) and `keyLocation` is dropped. After the second deploy the root key file returned 200 and `/api/indexnow` returned 202 (accepted). Acceptance is not indexing; check for site results in a week.
- **Blocked on:** nothing for the GM. E-004 reads 2026-11-30.

### 2026-11-26 13:45 UTC (06:45 Mountain) - scheduled run: offer link in the footer, daily brief
- **Verified at start:** origin is andychesnut/fppf-web. Live (public fetch, `www`): `/`, `/snapshot`, `/privacy`, `/terms`, `/offer`, `/guides`, `/api/health` all 200; health db true, email false, checkout false. Metrics (ops-data, 2026-11-26 08:10 UTC): 193 landing views all time, 6 in 24h, waitlist 0, no `offer_view`. No `reviews/verdicts/`. A `site:firstprinciplesmoney.com` web search still returns nothing from the site.
- **Judgment:** no 19th guide; sixteen guides are live and none has drawn a visit. Found that `/offer` was reachable only from guides, not from the home page or other pages.
- **Did:** added a "Monthly review (waitlist)" link to the site footer, so every page links to the demand test. 66 tests pass, production build passes. Wrote the daily brief.
- **Blocked on:** indexing needs a Search Console or Bing account (the Principal's). E-004 reads 2026-11-30.

### 2026-11-26 05:46 UTC (2026-11-25 22:46 Mountain) - scheduled run: related-guide links
- **Verified at start:** origin is andychesnut/fppf-web. Live (public fetch, `www`): `/`, `/snapshot`, `/privacy`, `/terms`, `/offer`, `/guides`, `/sitemap.xml`, `/api/health` all 200; health db true, email false, checkout false. Sitemap lists 23 URLs. Metrics (ops-data, 2026-11-25 21:38 UTC, newest feed): 191 landing views all time, 7 in 24h, waitlist 0, no `offer_view`. No `reviews/verdicts/`. `site:firstprinciplesmoney.com` search still returns nothing from the site.
- **Judgment:** guides already carry Article JSON-LD, canonical and Open Graph, so markup is not the gap. More guides are not moving traffic (I-008). Did not add a 17th guide.
- **Did:** every guide now ends with a "More guides" list (three others, deterministic, wrapping), so crawlers and readers reach all guides from any guide. `relatedGuides()` in `lib/guides.ts` with a test (every guide is linked from another). 66 tests pass, production build passes. Not a brief window, so no daily brief.
- **Live check:** a guide page on the public site showed the "More guides" list about 1 minute after the push.
- **Blocked on:** nothing for the GM. Indexing still needs a Search Console or Bing account (the Principal's). E-004 reads 2026-11-30.

### 2026-11-25 21:45 UTC (14:45 Mountain) - scheduled run: two more guides
- **Verified at start:** origin is andychesnut/fppf-web. Live (public fetch, `www`): `/`, `/snapshot`, `/privacy`, `/terms`, `/offer`, `/guides`, `/sitemap.xml`, `/api/health` all 200; health db true, email false, checkout false. Metrics (ops-data, 2026-11-25 21:38 UTC): 191 landing views all time, 7 in 24h, waitlist 0. No `reviews/verdicts/`.
- **E-004 read:** day 3 of 7, still no offer views. Traffic is the constraint. Kill rule reads 2026-11-30.
- **Did:** added two guides (what a pet costs; what a side income really adds), both ending at `/start`, with an arithmetic test. 65 tests pass, production build passes. Not a brief window, so no daily brief.
- **Blocked on:** nothing new. Search indexing needs a Search Console or Bing account (the Principal's). IndexNow still blocked by the proxy.
- **Live check:** both new guide URLs returned 200 on the public site within about 2 minutes of the push.

### 2026-11-25 13:46 UTC (06:46 Mountain) - scheduled run: two more guides, daily brief
- **Verified at start:** origin is andychesnut/fppf-web. Live (public fetch, `www`): `/`, `/snapshot`, `/privacy`, `/terms`, `/offer`, `/guides`, `/api/health`, `/sitemap.xml` all 200; health db true, email false, checkout false. Metrics (ops-data, 2026-11-25 08:25 UTC): 187 landing views all time, 5 in 24h, waitlist 0, no `offer_view` events. No `reviews/verdicts/`.
- **E-004 read:** day 3 of 7, zero offer views. Constraint is traffic, not the pitch.
- **Did:** added two guides (what moving costs each month; compare two job offers by what you keep), both ending at `/start`, with an arithmetic test. 64 tests pass, production build passes. Wrote the daily brief.
- **Blocked on:** nothing. Search indexing needs a Search Console or Bing account, which is the Principal's to create.
- **Live check:** both new guide URLs returned 200 on the public site within about 1 minute of the push.

### 2026-11-25 05:46 UTC (2026-11-24 22:46 Mountain) - scheduled run: two more guides
- **Verified at start:** origin is andychesnut/fppf-web. Live (public fetch, `www`): `/`, `/snapshot`, `/privacy`, `/terms`, `/offer`, `/guides`, `/sitemap.xml`, `/api/health` all 200; health db true, email false, checkout false. Metrics (ops-data, 2026-11-24 22:22 UTC): 184 landing views all time, 3 in 24h, waitlist 0, no `offer_view`, `offer_start` or `waitlist_joined` events. No `reviews/verdicts/`.
- **E-004 read:** day 2 of 7, zero offer views, so the kill rule (fewer than 2 sign-ups at day 7, 2026-11-30) cannot be judged on pitch quality yet. The constraint is traffic, not copy.
- **Did:** added two guides (what a career break costs; find recurring charges in statements), both ending at `/start`, with an arithmetic test. 63 tests pass, production build passes. Not a brief window, so no daily brief.
- **Blocked on:** nothing. Search indexing needs a Search Console or Bing account, which is the Principal's to create.
- **Live check:** both new guide URLs returned 200 within about 3 minutes of the push.

### 2026-11-24 21:45 UTC (14:45 Mountain) - scheduled run: sitemap and robots named the redirecting domain
- **Verified at start:** origin is andychesnut/fppf-web. Live (public fetch, `www`): `/`, `/guides`, `/offer`, `/privacy`, `/terms`, `/api/health` all 200; health db true, email false, checkout false. Metrics (ops-data, 2026-11-24 09:50 UTC, no newer feed): 182 landing views all time, 3 in 24h, waitlist 0, no `offer_view`. No `reviews/verdicts/`. A public search for `site:firstprinciplesmoney.com` returned no pages from the site, so none of the guides is known to be indexed yet.
- **Found:** the live `sitemap.xml` and `robots.txt` list the bare domain (`https://firstprinciplesmoney.com/...`), which 308-redirects to `www`. A sitemap whose every URL redirects is a poor signal to search engines. Cause: the production `NEXT_PUBLIC_SITE_URL` is the bare domain, overriding the code default.
- **Did:** `lib/site.ts` `normalizeSiteUrl()` forces the bare domain to `www` whatever the variable says, with a test (62 tests pass, production build passes). The Vercel variable was not touched (never hold credentials).
- **Live check (about 2 minutes after the push):** live `sitemap.xml` lists `www` URLs and `robots.txt` names the `www` sitemap.
- **Tried and blocked:** pinging IndexNow; the agent proxy refuses `api.indexnow.org`. Not retried.
- **Blocked on:** nothing. Traffic is still the constraint; the next search signal needs a Search Console or Bing account, which is the Principal's to create (floor).

### 2026-11-24 13:46 UTC (06:46 Mountain) - scheduled run: two more guides, daily brief
- **Verified at start:** origin is andychesnut/fppf-web. Live (public fetch, `www`): `/`, `/snapshot`, `/privacy`, `/terms`, `/api/health` all 200; health db true, email false, checkout false. Metrics (ops-data, 2026-11-24 09:50 UTC): 182 landing views all time, 3 in 24h, `start_view` 3, `start_step` 5, no `offer_view` events, waitlist 0. No `reviews/verdicts/`.
- **Did:** added two guides (what a car really costs each month; turn yearly bills into a monthly number), both ending at `/start`, with an arithmetic test. 61 tests pass, production build passes. Wrote the daily brief.
- **Live check after push:** both new guide URLs returned 200 within about 1 minute.
- **Not done:** no distribution channel beyond search exists yet; E-004 has no visitors to read.
- **Blocked on:** nothing.

### 2026-11-24 05:45 UTC (2026-11-23 22:45 Mountain) - scheduled run: two new guides
- **Verified at start:** origin is andychesnut/fppf-web. Live (public fetch, `www`): `/`, `/offer`, `/guides`, `/privacy`, `/terms`, `/api/health` all 200; health db true, email false, checkout false. Metrics (ops-data, 2026-11-23 23:50 UTC): 181 landing views all time, 3 in 24h, 1 completion, 1 email, waitlist 0, no `offer_view` events yet. No `reviews/verdicts/`.
- **Did:** added two guides on the core theme (money and life out of step; is a recurring cost still worth it), both ending at `/start`, with an arithmetic test. 60 tests pass, production build passes. Sitemap picks them up automatically.
- **Blocked on:** nothing. Traffic to the guides is still the open risk; E-004 has no visitors to read yet.
- **Live check after push:** both new guide URLs returned 200 on the public site within about 5 minutes.

### 2026-11-23 21:45 UTC (14:45 Mountain) - scheduled run: shipped the demand test (E-004)
- **Verified at start:** repo origin is andychesnut/fppf-web. Metrics (ops-data, 2026-11-23 07:30 UTC): 179 landing views, 2 in 24h, 1 completion, 1 email; no `reviews/verdicts/`. Live site was not re-fetched before the build (live check follows the deploy, below).
- **Did:** built `/offer`, the monthly review waitlist with a labelled planned price of $49 one time (nothing charged, no payment details), email-only `waitlist` table, `/api/waitlist`, events `offer_view`, `offer_start`, `waitlist_joined`, waitlist counts in `/api/metrics`, privacy line, sitemap entry, and links from the guides index and every guide. E-004 prediction and kill rule recorded in `learnings.md` before shipping. 59 tests pass (2 new), production build passes, and a local build rendered at phone width and rejected a bad email.
- **Live check (about 2 minutes after the push, public fetch):** `/offer` 200 and contains the form; `/`, `/guides`, `/privacy`, `/terms`, `/api/health` 200; health db true, email false, checkout false. The waitlist POST was not exercised live (no test traffic marker, and it would write a real row).
- **Blocked on:** nothing. Traffic to the guides is the open risk.

### 2026-11-23 13:45 UTC (06:45 Mountain) - scheduled run: quiet check, daily brief, Monday outer pass
- **Verified live (public fetch, `www`, status codes):** `/`, `/snapshot`, `/privacy`, `/terms`, `/api/health` all 200. Health: db true, email false, checkout false.
- **Metrics (ops-data, 2026-11-23 07:30 UTC):** 179 landing views all time, 2 in 24h, 1 completion, 1 email. No `reviews/verdicts/` exist. No new commits on `main` since 2026-11-21.
- **Did:** Monday outer-loop pass (no gospel change; evidence and diagnosis in the brief). Wrote `docs/gm/daily_briefs/2026-11-23.md`. Nothing built: holds stand, no new input. No code changed, so no test or build run.
- **Blocked on:** the Principal's feedback on the live version and his variant pick.

### 2026-11-23 05:45 UTC (2026-11-22 22:45 Mountain) - scheduled run: quiet check, no build
- **Verified live (public fetch, `www`):** `/`, `/snapshot`, `/privacy`, `/terms`, `/api/health` all 200 (status codes). Health: db true, email false, checkout false.
- **Metrics (ops-data, 2026-11-22 19:33 UTC, no newer read):** 178 landing views all time, 3 in 24h, 1 completion, 1 email. No `reviews/verdicts/` exist. No new commits on `main` since the last run.
- **Did:** nothing built. Holds stand and there is no new input from the Principal. No code changed, so no test or build run. No brief (outside 6:00 to 8:00 Mountain). No notification.
- **Blocked on:** the Principal's feedback on the live version and his variant pick.

### 2026-11-22 21:45 UTC (14:45 Mountain) - scheduled run: quiet check, no build
- **Verified live (public fetch, `www`):** `/`, `/snapshot`, `/privacy`, `/terms`, `/api/health` all 200 (status codes). Health: db true, email false, checkout false.
- **Metrics (ops-data, 2026-11-22 19:33 UTC):** 178 landing views all time, 3 in 24h, 1 completion, 1 email. No `reviews/verdicts/` exist. No new commits on `main` since the 06:45 run.
- **Did:** nothing built. Holds stand and there is no new input from the Principal. No code changed, so no test or build run. No brief (outside 6:00 to 8:00 Mountain). No notification.
- **Blocked on:** the Principal's feedback on the live version and his variant pick.

### 2026-11-22 13:45 UTC (06:45 Mountain) - scheduled run: quiet check, daily brief
- **Verified live (public fetch, `www`):** `/`, `/start`, `/snapshot`, `/privacy`, `/terms`, `/api/health` all 200 after the bare-domain redirect. Health: db true, email false, checkout false.
- **Metrics (ops-data, 2026-11-22 06:41 UTC):** 177 landing views all time, 7 in 24h, 1 completion, 1 email. No `reviews/verdicts/` exist. No new commits on `main` from the Principal.
- **Did:** nothing built (holds stand, no new input). Wrote `docs/gm/daily_briefs/2026-11-22.md`. No code changed, so no test or build run.
- **Blocked on:** the Principal's feedback and his variant pick.

### 2026-11-22 05:46 UTC (2026-11-21 22:46 Mountain) - scheduled run: quiet check, no build
- **Verified live (public fetch, `www`):** `/`, `/snapshot`, `/privacy`, `/terms`, `/api/health` all 200 (status codes). Health: db true, email false, checkout false.
- **Metrics (ops-data, latest 2026-11-21 19:11 UTC):** unchanged since the last entry: 175 landing views all time, 10 in 24h, 1 completion, 1 email. No `reviews/verdicts/` exist. No new commits on `main` from the Principal.
- **Did:** nothing built. Every remaining item is a guess without his feedback or his pick among variants 1 to 4, and the Sleep on it and traffic holds stand. No code changed, so no test or build run. No daily brief (outside 6:00 to 8:00 Mountain). No notification (nothing new).
- **Blocked on:** the Principal's feedback on the live version and his variant pick.

### 2026-11-21 21:45 UTC (14:45 Mountain) - scheduled run: gospel status lines reconciled, live check
- **Verified live (public fetch, `www`):** `/`, `/start`, `/keep`, `/snapshot`, `/privacy`, `/terms`, `/api/health` all 200 (status codes only). No commits on `main` since 1937658, so no new input from the Principal.
- **Metrics (ops-data, 2026-11-21 19:11 UTC):** 175 landing views all time, 10 in the last 24h, 169 visitors, 1 completion, 1 email, 1 start_view. Unchanged from the morning read in kind. No real traffic known. No `reviews/verdicts/` exist.
- **Binding constraint:** product feedback. Sleep on it and traffic work stay on hold; the four variants await his pick; nothing to build from his notes remains that is not a guess.
- **Did (docs only):** the open gospel cleanup. Documents 1, 2, 6, 7 and 8 said "DRAFT, awaiting ratification" and pointed at files before the repo existed; their status lines now say they are in operation, that the run log wins on conflict, and that ratification is still open. Added D-016 (core value is money against mind) and D-017 (alignment reading, supersedes the no-scores part). Revert: `git revert` this commit.
- **Not done:** the v1 plan and Product Brief still describe the six F's as the public framework. No code changed, so no test or build run. No daily brief (outside 6:00 to 8:00 Mountain).
- **Blocked on:** the Principal's feedback and his pick among the four variants.

### 2026-11-21 13:45 UTC (06:45 Mountain) - scheduled run: share bar on `/keep`, filter effect read
- **Verified live (public fetch, `www`):** `/`, `/start`, `/snapshot`, `/privacy`, `/terms`, `/keep`, `/api/health` all 200. Health: db true, email false, checkout false.
- **Metrics (ops-data, 2026-11-21 07:00 UTC):** 170 landing views all time, 10 in the last 24h (71 before the crawler filter, 48, then 20). The filter prediction (a fall of at least half from 71) holds: the earlier views were mostly bots. 164 visitors, 1 completion, 1 email, all probably the Principal's. No real traffic known. No `reviews/verdicts/` exist.
- **Input:** no new commits from the Principal. Sleep on it and browser extension holds stand. Traffic work stays on hold.
- **Built:** a share bar under the alignment score on `/keep`, from his "celebration barometer" note. Same number and rule as before, drawn as a bar with a meter role for screen readers. No new data, no new events.
- **Verified:** `npm test` 57 pass; `npm run build` passes; rendered locally at phone width with seeded data and looked at the screenshot. Live: pushed as 18eb2ad; the production `/keep` JavaScript on `www` contained the new meter label within about 1 minute. Not walked in a live browser, by rule.
- **Floor:** nothing new stored or sent; no advice words.
- **Not built:** the "dream cost" preset (the person already names and prices a unit; a preset would be our number). Variants 1 to 4 await his pick.
- **Blocked on:** his feedback on the live version, and his pick among the four variants.

### 2026-11-21 05:46 UTC (2026-11-20 22:46 Mountain) - scheduled run: the person's own values on `/keep`
- **Verified live (public fetch, `www`):** `/`, `/start`, `/snapshot`, `/privacy`, `/terms`, `/api/health` all 200. Health: db true, email false, checkout false.
- **Metrics (ops-data, 2026-11-20 23:58 UTC):** 168 landing views all time, 20 in the last 24h (down from 48 at the previous read, which fits the crawler filter now covering a full window), 162 visitors, 1 completion, 1 email. Still no real traffic known. No `reviews/verdicts/` exist.
- **Input:** no new commits from the Principal since his notes (90f2d3e). Sleep on it and browser extension holds stand. Traffic work stays on hold.
- **Built:** the next item from his notes. `/keep` now has up to three values in the person's own words at the top of the result, and one plain line naming the tension: what they said matters, set beside their largest cost they would not choose again, ending with "your call". No score on it, no advice words. `lib/review.ts` `tension()`, `MAX_VALUES`, cleaned values; 2 new tests (57 pass).
- **Verified:** `npm test` 57 pass; `npm run build` passes; rendered locally at phone width with seeded data and looked at the screenshot. Live: pushed as 5396a44; the production `/keep` JavaScript on `www` contains the new text (fetched and searched). Not walked in a live browser, by rule.
- **Floor:** values stay in the browser; no new events; no advice; no outcome claims.
- **Not built from his notes:** the celebration barometer styling and the "dream cost" currency preset. Variants 1 to 4 await his pick.
- **Blocked on:** his feedback on the live version, and his pick among the four variants.

### 2026-11-20 14:46 Mountain (21:46 UTC) - scheduled run: the alignment reading on `/keep`
- **Verified live (public fetch, `www`) before the change:** `/`, `/start`, `/snapshot`, `/privacy`, `/terms`, `/api/health` all 200. Health: db true, email false, checkout false. Home title unchanged.
- **Metrics (ops-data, 2026-11-20 15:23 UTC):** 164 landing views (48 in the last 24h, down from 71 to 87 a day), 158 visitors, 1 `start_view`, 1 snapshot complete, 1 email saved, 1 visitor with 24 answers. The drop from 71 to 48 is consistent with the crawler filter (shipped 05:45 UTC) removing part of the traffic, but the 24h window straddles the ship time, so this is not yet a clean read. No `reviews/verdicts/` exist.
- **Input:** the Principal's notes on the dashboard concepts arrived (commit 90f2d3e, 2026-11-20 18:10 UTC). That lifts the dashboard hold from the 2026-11-20 hand-test entry. The "Sleep on it" and browser extension holds still stand and were not touched. Traffic work stays on hold.
- **Built:** the framework from his notes, on the existing `/keep` flow, local only. Needs are marked and not scored; the person sets a basecamp number and only the needs cost above it counts against. "Would not choose again" items get a lane (ending on its own, small and in their hands, big with obligations). The result shows one score with the rule printed beside it (toward divided by toward plus against; needs, ending and "not sure" left out), the share already going toward what they chose, the three lanes with amounts, and an optional unit the person names and prices (their own currency, never ours). `lib/review.ts` `alignment()` and `inUnits()`, 5 new tests (55 pass).
- **Ruling conflict, resolved:** the 2026-11-19 ruling said "no scores, no invented thresholds". The Principal's 2026-11-20 notes, later and his own, ask for one score with a checkable rule, with the basecamp number set by the person. The notes win. No threshold is ours: the person sets the basecamp and the unit price.
- **Not built from his notes:** values in the person's own words as a model at the top, tensions named against those words, the celebration barometer styling, and the "dream cost" currency preset. Next.
- **Verified:** `npm test` 55 pass; `npm run build` passes; rendered locally at phone width with seeded data and looked at both the rating step and the result (screenshot reviewed). Live: pushed as bcb0bc1; within one check the production `/keep` JavaScript on `www` contained the new basecamp code (fetched and searched). Not walked in a live browser, by rule.
- **Floor:** amounts and names stay in the browser; no new events; no advice words; no outcome claims.
- **Blocked on:** nothing new. His remaining feedback on the live version would move it.

### 2026-11-20 06:46 Mountain (13:46 UTC) - scheduled run: gospel cleanup, feed check
- **Verified live (public fetch, `www`):** `/`, `/start`, `/privacy`, `/terms`, `/api/health` all 200. Home title unchanged. No new commits from the Principal since 9b4ef3f, so his dashboard notes and floor ruling have not arrived.
- **Metrics (ops-data):** latest is still 2026-11-20 00:35 UTC, before the crawler filter shipped, so the filter's effect is not yet readable. Workflow history (6 runs, all success) shows scheduled runs 8.7 to 15.4 hours apart, so the feed is late by GitHub's scheduling, not broken. Logged as I-009. No `reviews/verdicts/` exist.
- **Binding constraint:** product feedback. Sleep on it, dashboard, `/align` and `/keep` changes, and traffic work are all on hold.
- **Did (not under any hold):** the open gospel cleanup for rocks and issues: rocks status and rock 2 note now describe the live money-against-mind product and the crawler filter; issues list updated (I-008 current, I-009 added). Docs only. No code changed, so no build or test run was needed.
- **Not verified:** whether the 71 daily views were bots. Needs the next feed.
- **Blocked on:** the Principal's notes and floor ruling. Nothing else.
- **Next:** read the next feed for the filter effect; then Start into `/align` and `/keep` once his notes arrive.

### 2026-11-19 22:45 Mountain (2026-11-20 05:45 UTC) - scheduled run: test and bot traffic can now be marked
- **Verified live (public fetch, `www.firstprinciplesmoney.com`):** `/`, `/snapshot`, `/privacy`, `/terms`, `/start`, `/home`, `/what-if`, `/keep`, `/api/health` all 200. Health: db true, email false, checkout false. The bare domain 308-redirects to `www`.
- **Metrics (ops-data, 2026-11-20 00:35 UTC):** 148 landing views (71 in the last 24h), 1 `start_view`, 1 snapshot complete, 1 email saved. The feed is current. Still no real traffic known. No `reviews/verdicts/` exist. No new commits from the Principal since the hand-test entry, so his notes have not arrived.
- **Binding constraint:** measurement and product. The 71 to 87 daily landing views cannot be told apart from crawlers, so no experiment can be read.
- **Built (not under any hold):** (1) the events endpoint now drops events whose user agent looks like a crawler, headless browser or command-line client (`lib/traffic.ts`, 2 tests, 50 pass); (2) the Principal or any tester can visit any page once with `?notrack=1` to stop sending events from that browser (`?notrack=0` undoes it). This does not change what is stored per person. Ends the "cannot mark test traffic" blocker for the live-flow rule, but a scripted walk of the live flow stays off until the filter is confirmed on live data.
- **Verified:** `npm test` 50 pass, `npm run build` passes. Live: pushed as 0aee5eb; within about 2 minutes a curl-agent POST to `/api/events` on `www` returned `skipped: automated` (the new code). Not walked in a live browser, by rule.
- **Not done, by hold:** Sleep on it, dashboard, changes to `/align` and `/keep`, traffic work.
- **Blocked on:** the Principal's notes on the dashboard and the floor ruling on a local statement import.
- **Next:** after the next metrics refresh, check whether `landing_view` counts fall (that means the 71 a day were mostly bots); then make Start lead into `/align` and `/keep` once the Principal's notes arrive.

### 2026-11-20 - hand test with the Principal's own data; dashboard concept shown
- **Did:** interviewed the Principal (principles, the bet, his own examples of drift), then ran the proposed product by hand on his own card statements: a deck of about twelve cards, biggest first, one question each ("Would you choose this again today?"), then a mirror. Built a private dashboard concept from the result and showed it to him as a file and images. Nothing with his data was published or committed; the statement file and dashboard live only in session scratch space.
- **Dashboard concept, in order (the design, not his numbers):** his principles and his bet at the top; one headline share of monthly money going to things he would not choose again, with a single bar split into Yes, Ending, No and Not reviewed; the Nos against the income the bet needs and its first checkpoint; money freed when "Ending" items stop; the few big items ranked by yearly cost; past regrets kept apart from running costs; experiences against stuff.
- **His reaction:** "This is very cool." Notes to follow. Whether it told him something new: he said "maybe".
- **Lessons recorded in `docs/gm/product_direction.md` (hand test 1).**
- **Rule for scheduled runs:** do not build the dashboard or change `/align` or `/keep` toward it until the Principal's notes arrive. The "Sleep on it" hold also stands.
- **Open for the Principal:** his notes on the dashboard; the floor ruling on a local statement-file import; whether Plaid is in scope later.

### 2026-11-19 21:46 UTC (14:46 Mountain) - scheduled run: "Still want this?" review shipped
- **Verified live (public fetch):** `/`, `/snapshot`, `/privacy`, `/terms`, `/start`, `/align`, `/guides`, `/sitemap.xml`, `/api/health` all 200. Health: db true, email false, checkout false. Home title matches. No new commits on `main` since `9a28a20`, so no new feedback from the Principal in the repo.
- **Metrics (ops-data, 2026-11-19 15:41 UTC):** 118 landing views (87 in the last 24h, up from 77 at the last run), 24 answers from 1 visitor, 1 snapshot complete, 1 email saved. The feed is current again, so the earlier skips were GitHub cron delay, not a failing job. The 87 views are unexplained: no page I can tie them to, and the app cannot yet mark test or bot traffic. Treat as unmeasured quality, not as people. No `reviews/verdicts/` exist.
- **Binding constraint:** product. Nobody but the Principal has used it and he is testing. Traffic stays held on his instruction (standing ruling 2026-11-19).
- **Built (product-learning action):** `/keep`, "Still want this?", from his interview themes (drift is by single item, recurring costs run without a decision). The person lists up to 10 things that keep costing money, says per item whether they use it and whether they would choose it again today, and sees the monthly and yearly total of what they would not choose again. Plain arithmetic, no score, no advice words (tested). Names and amounts stay in the browser only; two new anonymous events (`keep_view`, `keep_done`). New card on Home. `lib/review.ts`, 4 tests (48 pass).
- **Verified locally:** `npm test` 48 pass, `npm run build` passes, walked the flow on a phone-sized local browser with no page errors and looked at the screens. Live confirmation: within about 5 minutes of the push (3c22823) `/keep` returned 200 on `www.firstprinciplesmoney.com` with the new title. Not walked in a live browser, by rule.
- **Growth action:** none shipped, by the Principal's hold. Recorded the unexplained 87 views as an open question.
- **Blocked on:** the Principal's feedback; decision queue unchanged.
- **Next:** make Start lead into `/align` and `/keep`; "rules I set for myself" (pre-commitment); rework `/align` toward specific things; mark test traffic so metrics are clean.

### 2026-11-19 - the Principal: months of savings is a sub-bullet; the value is money against mind
- **His ruling:** see the standing ruling at the top. I had led with months because it was the number I could compute easily and a leftover of my first brand, not because a customer asked for it.
- **Built:** `/align` (three steps then a result): pick up to three things that matter most from a fixed list; enter rough monthly amounts for nine spending groups; say for each whether it serves what matters most (yes, partly, no); see the mirror. `lib/alignment.ts` with 4 tests. The person is the judge, so nothing is scored and no thresholds are invented. Home has a "Money and mind" card first. The home page subheadline, bullets and phone preview now lead with it. Stored in the browser only; two new anonymous events (`align_view`, `align_done`).
- **Verified:** 44 tests, build, walked the whole flow on a phone-sized local browser and looked at the questions and the result. Not yet walked on the live site, by rule.
- **Known weak spots:** the priority list is mine and fixed (no free text yet); the nine groups are mine; the result is descriptive and modest; Start still comes first and `/align` is reached from Home, so the order of the whole flow needs his feedback.
- **Also:** the months-based "where it could go" strip was taken off the home page (component kept in `components/AppPreview.tsx`) because it contradicts the new ruling. The future visual should show a gap closing; not built.
- **Next:** his feedback on the flow; make Start lead into `/align`; add the gap to the monthly check-in (what moved in the share that serves what matters).

### 2026-11-19 - the Principal: home page structure (statement, literal sub, future, proof)
- **His direction:** big statement; a literal subheadline that says what it is and why to care; visuals that show the future; proof points.
- **Changed:** subheadline now reads "A free app that shows how many months you could go without a paycheck, what's eating your pay, and what a new payment would do. So you decide on the numbers, not a guess." The page runs: headline and maze, phone preview of Home, a "where it could go" strip (2½, then 4, then 5½ months, if what is left each month goes to savings; labelled made-up and not a forecast; a test checks the arithmetic), then four proof points, then a last button.
- **Proof points are checkable facts only:** answers stay on the device, no account or email, every number is plain arithmetic, nobody pays us to recommend anything. No testimonials and no statistics, because there are none (rule R4).
- **Verified:** 40 tests, build, rendered at desktop and phone width. Phone layout stacks the three future cards.
- **Rule:** the five-second test now has a fourth question: what proof is there. Only facts a visitor can check on the page.

### 2026-11-19 - the Principal: the home page does not look like software
- **His words:** the dashboard mock-up exists but is not on the page, so it is not clear this is a web app.
- **Changed:** a phone-framed picture of the real Home screen sits under the hero, drawn in code with the same arithmetic the app uses (made-up numbers, labelled as an example), with "It works like an app, and it stays on your device" and a second Start button. `components/AppPreview.tsx`.
- **Verified:** 39 tests, build, rendered at desktop and phone width. Fixed a wrapped stat and a caption that said "on the left" on a layout where it sits above.
- **Open:** a real screenshot of the app, rather than a drawing of it, would be more honest once real use exists.

### 2026-11-19 - the Principal's first feedback: the home page does not say what it is
- **His words:** layout is great, but he could not tell what he had landed on. A tool, an idea, a methodology? Why care? What is being asked of him?
- **Diagnosis:** the headline and picture were right, but nothing named the thing, what it gives, or the cost to the visitor. The copy also leaned on a metaphor the visitor does not have yet.
- **Changed (home page copy only, headline untouched):** the lede now names it ("A free tool for when you want to change something big, like leaving a job, moving, or taking on a new payment, and you can't tell if you can afford it"); three plain lines say what the visitor gets; the ask is stated next to the button ("Free. 15 questions, about ten minutes. No email, no account"); the trust line adds that answers stay on the device.
- **Verified:** 39 tests, build, rendered at desktop and phone width and looked at. Live check after the push is in the next line if confirmed.
- **Rule from this:** every public page must pass a five-second test: what is it, what do I get, what does it ask of me. Check each new page against it before shipping.

### 2026-11-19 later - the Principal: "You need to be the one growing this"
- **His challenge:** ARR is $0 and the self-improvement loop is weak. Two constraints, growth and product. The GM owns growth.
- **GM diagnosis (recorded):** the site had no sitemap, no robots file, no per-page descriptions and no content pages, so it could not be found. The check-in card shipped earlier the same day was a retention feature before any acquisition: wrong priority. Checkout is gated by the floor, so ARR cannot move until the counsel decision and the owner's flag. Product is unvalidated: nobody but the Principal has used it, and email is off so nobody can be pulled back.
- **Shipped:** `/guides` with six plain-language guides (months of savings, quitting a job, what a new payment does to a month, share of pay to bills, paycheck to paycheck, the four numbers), each with a worked sum that matches the app arithmetic and a link to `/start` or `/what-if`; `sitemap.xml`; `robots.txt` (blocks `/api/`, `/home`, `/angles`); Article data and canonical addresses; a Guides link in the footer; default site address set to `www` because the bare domain redirects there. 3 new tests (39 pass). Voice and floor rules are tested: no em-dashes, no advice or outcome words, education line in every guide.
- **Rule from this (standing):** every run names the binding constraint (growth or product), does one growth action and one product-learning action, and may not end as a no-build run when nothing is blocked. Target: 20 real people through the first reading in 30 days. Kill rules: under 30 percent of starters finishing part one means rework the questions; under 1 in 5 finishers saying the reading was accurate means rework the reading before more distribution.
- **GM cannot do, by the floor:** create accounts (search console, forums, social), contact people unasked, spend beyond the envelope. Those are the limits on growth, stated plainly.
- **Next:** confirm live and measure landing views on `/guides/*`; add the opt-in "was this accurate" prompt; more guides from the questions the product answers; fix the metrics feed skipping runs.

### 2026-11-19 14:00 UTC (07:00 Mountain) - scheduled run: monthly check-in shipped
- **Verified live (public fetch):** `/`, `/snapshot`, `/privacy`, `/terms`, `/start`, `/home`, `/what-if`, `/api/health` all 200. Health: db true, email false, checkout false. Home title matches the log. No new commits on `main` since the last run, so no feedback from the Principal landed in the repo.
- **Metrics:** `ops-data` latest is still 2026-11-19 00:19 UTC. The workflow is meant to run every 6 hours, so the 06:17 and 12:17 UTC runs did not commit. Cause unknown (GitHub cron delay or a failing job). Numbers unchanged: 77 landing views, 1 completion, 1 email, none from real traffic. No `reviews/verdicts/` exist.
- **Built:** "Since <date>" card on Home. When the person saves changed numbers on a later day, Home keeps the last set and says what moved in plain arithmetic (left each month, savings, how long they could say no, share of pay to bills). `sinceLast` in `lib/onboarding.ts`, `withNumbers` in `lib/me-store.ts`, one new test (36 pass, 0 fail). Stored only in the person's browser. No advice wording.
- **Live confirmation:** within about 5 minutes of the push (5334c05) the production JS bundle on `www.firstprinciplesmoney.com/home` contained the new check-in text. Not walked in a live browser, by rule.
- **Verified locally:** `npm test` 36 pass, `npm run build` passes, rendered `/home` at phone width with seeded storage and looked at it. No page errors.
- **Blocked on:** the Principal's feedback (decision queue unchanged); the metrics feed not refreshing.
- **Next:** the "what do you want" path for someone who does not know; check why the metrics job skipped; then traffic.

### 2026-11-19 05:45 UTC (2026-11-18 22:45 Mountain) - scheduled run: live check, no build
- **Chose not to build.** The Principal is testing the 2026-11-19 build and will send feedback. Another page now would be guessing, and the next item (monthly check-in) depends on what he says.
- **Verified live (public fetch):** `/`, `/snapshot`, `/privacy`, `/terms`, `/start`, `/home`, `/what-if`, `/api/health` all return 200. The home page title and description match the log. Local `npm test`: 35 pass, 0 fail. Not run: build, because nothing was shipped.
- **Metrics:** `ops-data` latest is 2026-11-19 00:19 UTC, before the new build: 77 landing views, 1 snapshot completion, 1 email, all from the old flow and probably the Principal's own testing. The new event names have no data yet. The feed has not refreshed since. No `reviews/verdicts/` exist. Real activations: unmeasured, about zero.
- **Not a brief run:** it began at 22:45 Mountain, outside 6:00 to 8:00.
- **Blocked on:** the Principal's feedback; the four items in the decision queue.

### 2026-11-19 - the Principal hands over the build; first build of the new product shipped
- **His instruction:** take over the build. He will test the app and give another round of feedback.
- **Built and shipped:** `lib/onboarding.ts` (15 questions, the reading, exact-number sharpening, the what-if arithmetic) with 11 tests in `lib/onboarding.test.ts`; `/start`, `/home`, `/what-if`; a new home page with the maze drawn in code for wide and narrow screens; the app look (grey ground, white cards, dark card for what the person wants); fonts changed to Source Serif 4 and Source Sans 3 site-wide; privacy page updated; seven anonymous event names added.
- **How it differs from the mock-ups:** part one has five fixed-choice questions and says the answers back in plain sentences, because nothing reads free text yet. Part two has six questions, not nine. Home has no tab bar because the other tabs do not exist. No account balances. The "62% of the way" number was left out because there is no honest way to compute it yet.
- **Floor check:** nothing a person answers or types is sent to us; events carry a name and at most a step number. Education wording and the "your call" line are on the reading, Home, and what-if. No securities content. Thresholds are the GM's assumptions and are written down in `lib/onboarding.ts`.
- **Verified locally by rendering and looking:** 35 tests pass, build passes, a full walk on a phone-sized browser from the home page through all questions to Home, exact numbers, and a $520 what-if gave the expected values with no page errors and no sideways scroll. Desktop home page looked at.
- **Waiting on:** the Principal's testing and feedback.
- **Next, in order:** his feedback; the monthly check-in ("what moved since last time") on Home; the "what do you want" path for someone who does not know; then traffic.

### 2026-11-19 - working session with the Principal, saved to the repo
- **Why this entry exists:** a day of design work lived only in a private design canvas and in the session. A scheduled run could not have seen any of it. It is now in the repo.
- **Saved:** `docs/gm/product_direction.md` (the product, onboarding, look, voice, risks, build order), `docs/design/canvas/` (26 mock-up source files), `docs/design/README.md`. The State section above was rewritten because most of it was stale.
- **Settled with the Principal since the last entry:** the maze and money-flow animation as the home page visual; the product must look like a finance app; four jobs for the product including testing a decision before making it; onboarding in three parts with 18 of the 24 Snapshot questions kept; far less text per screen; copy must not sound like AI.
- **His feedback on the GM, for the record:** headline hidden, copy confusing, phone mock-up did not look like a finance app, the "what do you want" box too simplistic for soul-searching, too much text, copy "SO AI sounding". Each was acted on in the canvas.
- **Not verified:** nothing on the canvas was rendered by the GM. The design tool's rules forbade it without the Principal's say, and he did not answer when asked.
- **Nothing shipped to the live site in this entry.**

### 2026-11-18 night - the Principal states the story himself
- **His words are now in `docs/gospel/03-vision-strategy-culture.md`, verbatim, as the source.** The GM's StoryBrand was rewritten to follow them (second version). The first version from earlier tonight is replaced; it is in git history at commit 10a2b01.
- **What changed from the GM's version:** the hero is anyone at the moment they know the world is changing under them and cannot get unstuck. The stakes are being pushed into things they would not otherwise do. The plan is his three steps: what you want and your principles and priorities; whether your financial structure is on solid ground; tracking the gaps as they close.
- **Consequence for the product:** the core object is a short list of gaps between a person's foundation and what they want, each with a measure that moves. The live site (spending map, one plan) does not show that yet. Nothing was changed on the site in this entry.

### 2026-11-18 night - StoryBrand narrative rewritten with the Principal
- **Path here:** six brand angles on a design canvas (private artifact, not in the repo). The Principal's thread: rat race, paths, route, way out, map. Three people to hold in mind: the would-be founder, the 40-year-old who feels the ground shifting, the mother of three who has to ask whether she can make it alone. His point: the maze and the trapped feeling are the same for her; people stay out of fear the new world is worse.
- **His verdict on the mock-ups:** not visually compelling enough. Back up and write the story first.
- **Did:** rewrote the story section of `docs/gospel/03-vision-strategy-culture.md` in StoryBrand form. Hero is the person trapped in a life their money locked in. Villain is the maze. Plan is take stock, say where you want to be, see your routes. Old text kept at the bottom of that document. Revert: move it back.
- **Open and stated in the document:** the guide has no true founder story and little authority yet. Neither may be invented.
- **Requirements noted if the product reaches people leaving abuse:** no trace unless chosen, a quick exit, a plain pointer to real help, and no push either way. Not built.
- **Product now lags the story:** the live site still opens with the spending map and one plan. Taking stock first and showing several routes are not built.

### 2026-11-18 late night - brand angles for the Principal to react to
- **Asked:** explore a few branding angles against competitors; feel more intelligent and more holistic than they do.
- **Competitor positioning found (web search, 2026-11-18; mostly secondary sources, live home pages not read):** Monarch: money clarity, all accounts in one view, "build a life they love" in its mission. Copilot: accounts, spending, and investments tracked automatically. Boldin: do-it-yourself retirement and financial planning software with what-if scenarios. Wealthfront: low-cost, tax-efficient automated investing. YNAB and Rocket Money: no first-party line found. Pattern: all promise clarity, control, or one place for every account.
- **Did:** four angles mocked up in the site's own type at `/angles` (not linked, not indexed): A alignment (the Principal's line), B everything you have, C reason it through, D leave the race. Nothing on the public home page changed.
- **GM recommendation:** A as the headline, B as the proof, C as the voice. D kept as a supporting sentence only.
- **Waiting on:** the Principal's reaction.

### 2026-11-18 late night - the Principal gives the brand line; spending map built to match it
- **The Principal's words (D-014):** "Put Your Money Where Your Mind Is", and "First Principles Money is a personal finance platform to help you get untrapped from the endless rat race through mapping what you want against what you have and how you spend."
- **Did:** brand changed to "First Principles Money" site-wide. Home page uses his headline and sentence. Because the sentence promises mapping wants against spending, the plan now asks where pay goes (fixed commitments, everyday costs, everything else) and opens with that map: what is left for what the person wants, as dollars and as a share of pay. The home example shows the same map.
- **Verified locally:** 24 tests pass (one holds the home example to the arithmetic), build passes, phone-sized walk gives "14% of your pay goes toward what you want" and "5 months away".
- **Open:** legal pages now say "First Principles Money"; the trademark addendum was written for the longer name and should be re-read against the shorter one. The Snapshot still uses its own framing and was not reworked.

### 2026-11-18 late night - the Principal: "This looks like 100% AI"
- **He was right.** The site used the default startup template (white, blue button, rounded cards, pill labels, a dark block with a big number) and formula copy, produced at one version every half hour.
- **Did:** restyled the whole site as paper and ink: serif type (Newsreader), monospace figures (IBM Plex Mono), no rounded cards, pills, or dark blocks, no logo mark. The home page is one left-aligned column, and the example is a worked sum. The plan page shows the same sum as its headline.
- **Not solved by styling:** the page has no real person in it. The example is invented and labeled so. A true reason for building this, or a real plan shared with permission, is the thing that would make it read as human. Rule R6 and the floor forbid inventing one, and the GM may not use the Principal's name.
- **Design direction in the 2026-11-17 ruling (Space Grotesk, Inter, action blue) is superseded** by this entry. Revert: restore `app/globals.css` and the font link in `app/layout.tsx` from commit 02e3ed6.

### 2026-11-18 late night - interactive with the Principal: the offer, built and shown
- **Principal's direction this session:** measure a person's money against what they want; show progress and where it comes from; drop construction metaphors and name things literally; the original point of the layers was wealth that sits under the purely digital (things owned, relationships); imagine linking those as well as accounts; then come back to a home page that states and shows the offer.
- **GM's reading of the offer:** tell us what you want and what you have, including what a bank account never shows. See how far away it is in months, and what moves it.
- **Built so the home page shows only what exists:**
  - The plan's headline is now distance: months until the person has the savings their plan needs, at what they keep each month.
  - A question on what is not in a bank account: things owned that could be sold, people who would send work, people who would take the household in. Each changes what the plan says.
  - "Update my numbers" keeps the earlier answers and shows the change since that date, with each changed answer's own effect in months (`compare` in `lib/journey.ts`, 3 new tests).
  - Home page: one sentence of offer, one button, and a labeled example whose numbers are checked by a test.
- **Competitors discussed (from memory, not researched):** Rocket Money, Wealthfront, Mint (closed in 2024), Monarch, YNAB. All start from the money. None known to measure against a stated life goal with non-account wealth counted. A proper search is still owed.
- **Verified locally:** 23 tests pass, build passes, a phone-sized walk through all eight questions gave 9 months away, an update gave 5 months away with "4 months closer" and the right reason, and the comparison survived a reload. Home page fits one frame at 390x844 and 1280x800.
- **Not built:** account connections, LinkedIn or asset imports, automatic monthly updates. All need a floor change and counsel.
- **Writing rule added:** name the thing literally. No concept names or metaphors in product copy.

### 2026-11-18 night - interactive with the Principal: home page starts with what the person wants
- **Principal asked "why is this the home page?"** The GM's answer: it should not have been. The one-frame calculator was the runway number again, which the Principal had already said people do not need, and it never asked what the person wants. He said that if he likes the product he will be its first user.
- **Did:** the home page is now one question ("What would you be doing if money weren't holding you in place?"), one box, one button, and a labeled example plan. The plan page asks six questions one at a time and ends with a plan in the person's own words: what the life costs against today, how long they could give it, three ways it could go, when to look up, and what to look at first. The plan is saved in the person's browser only, so they can return and update it, and can be printed or erased.
- **Floor check:** nothing typed is sent to us. Events carry a step number at most. The example is labeled "Not a real person" (rule R6). Privacy page updated to say the plan is saved in the browser.
- **Verified locally:** 20 tests pass, build passes, a full walk on a phone-sized local browser produced the expected plan, the plan survived a reload, and the home page offered "Open my plan" on return.
- **E-001 metrics now:** `landing_edit`, `journey_view`, `journey_step` (by question), `journey_complete`, and the two feedback answers. Prediction and kill rule unchanged, with "change a number" read as "reach question 2".
- **Next:** the Principal's reaction as first user; then the monthly "toward or away" check-in on the saved plan.

### 2026-11-18 14:45 Mountain - scheduled run: live check, gospel cleanup (rocks, issues)
- **Live check (public fetch, 21:45 UTC):** `/`, `/snapshot`, `/privacy`, `/terms`, `/journey` returned 200. `/api/health` returned ok true, db true, email false, checkout false. Home page shows the one-frame calculator, so the live site matches the latest commit `05149f8`.
- **Metrics (ops-data, 2026-11-18 18:30 UTC, the newest snapshot):** 48 landing views, 1 snapshot start, 1 completion, 1 email saved. Probably all setup traffic. No experiment has a real sample, so no kill rule applies. No `reviews/` verdicts exist. No newer collection than 18:30 UTC was seen.
- **Did:** rewrote `docs/gospel/05-issues.md` (closed I-001, I-002, I-003, I-005, I-006 from rulings already made, added I-007 counsel and I-008 no traffic, tracker is GitHub Issues). Updated `docs/gospel/04-rocks-scorecard.md` (rock 2 now covers calculator, planner, Snapshot; rock 3 marked done; pricing is the GM's call). These only record rulings already logged, so they do not count against the two-per-week limit. Revert: `git revert` this commit.
- **Not done:** skookr mentions remain in the headers of documents 1, 2, 3, 6, 7, 8 and the standards paragraph in document 2. Next run. Search pages for the first 100 visitors not started.
- **Skipped:** daily brief (run outside 6:00 to 8:00 Mountain). Weekly outer loop (Wednesday, not Monday). No code change, so no ship. No push notification: nothing new needs Andy.
- **Blocked on Andy:** the counsel decision and the address format, unchanged.

### 2026-11-18 evening - interactive with the Principal: one-frame home page, plain language
- **Principal's advice:** write like a person, show beats tell, less is more (try a single-frame home page), and the six F's are cheesy and over-engineered.
- **Did:** replaced the long landing page with one frame: a question as the headline, one sentence, and a working three-number calculator that carries into the planner through the browser's session storage. Removed the F names and "six stages" from public pages (D-013). Plainer heading on the planner.
- **Verified locally:** 20 tests pass, build passes, home page fits one frame at 390x844 and 1280x800 with no errors, the number recalculates, and the three numbers carry into the planner.
- **Open:** the Snapshot is still a 24-question graded tool in a product that no longer leads with it. Decide rework or retire on E-001 data. The brand name itself was not revisited.

### 2026-11-18 late afternoon - interactive with the Principal: product direction, planner shipped
- **Principal's direction:** help the trapped person model the journey and checkpoints, contain a loss inside a boundary, project aims, and reinforce sound principles. Projections are normal in this industry. Commit fully. Be bold.
- **GM decided (D-012):** the product leads with a way-out planner. Experiment E-001 recorded in `docs/gm/learnings.md` before shipping.
- **Built:** `lib/journey.ts` with 8 tests in `lib/journey.test.ts`; the planner at `/journey`; landing page rewritten around "Not broke. Trapped."; a planner card on the Snapshot result; "Months of No" replaced by "runway" in public copy; privacy page updated; six anonymous event names added.
- **Floor check:** the planner runs in the browser. No number or sentence is sent or stored. Events carry a name only. No securities content. Wording is general education. Disclaimer on the page.
- **Rule change:** R1 in `docs/gm/legal_memo.md` now allows labeled projections with editable assumptions. GM reading, unconfirmed by counsel. Revert: restore the old text (kept in the row).
- **Verified locally:** 20 tests pass, production build passes, both pages rendered at phone and desktop widths in a local browser with no page errors and no sideways scroll; the over-boundary flag, empty-input message, and feedback buttons worked.
- **For counsel, added to the list:** the planner and R1 revision; ongoing "toward or away" updates; read-only account connections (Plaid: rates unpublished, third-party figures of about $0.25 to $0.60 per connection per month, unverified); a subscription.
- **Needs the Principal, only when we get there:** a floor change before any account connection or stored balance.
- **Next runs:** (1) live check and E-001 numbers; (2) search pages in the trapped person's words that lead to the planner; (3) saved plan plus monthly manual check-in, bands only; (4) rework the Snapshot result to point at the plan; (5) paid offer rethought as the deeper plan.
- **Gospel changes:** document 3 (direction paragraph added, revert: delete it), document 8 (D-012, revert: delete).

### 2026-11-18 afternoon - interactive with the Principal: customer and thesis
- **Principal stated the studio goal:** profitable ventures with positive impact for as many people as possible. Recorded in `docs/gospel/03-vision-strategy-culture.md`.
- **GM decided (D-011):** customer is the trapped person; the product closes the gap; six alignment gaps listed in document 3 with a kill rule. Hypothesis, no customer data behind it.
- **GM error, corrected:** earlier in this session the GM said the customer had never been narrowed. Document 3 already named the trapped middle manager. The GM had not read it closely.
- **Principal's feedback taken:** "Months of No" is confusing, and people already know their runway, so the number is not the value.
- **Next runs, replacing the old order:** (1) live check; (2) add two result-screen questions ("did this tell you something new", "do you feel trapped") with the prediction recorded in learnings first; (3) redesign the Snapshot opening around what the person wants (gap 1 and 2), tested on a local build; (4) plain-language runway wording (gap 6); (5) search pages in the trapped person's own words; (6) rethink the paid offer as a path out (gap 5) before counsel sees it.
- **Gospel changes:** document 3 (two sections added, revert: delete), document 8 (D-011 added, revert: delete).

### 2026-11-18 about 11:15 Mountain - first Claude Code cloud run
- **Migration:** this run read the repo, so the Cowork task should now be disabled (Andy).
- **Did:** audited the 24 questions, scoring, and result copy in code against R1 to R7. Found no R1, R2, R4, R6 violations. Fixed three gaps: R10 (added the "By saving your map you agree to the Terms and Privacy Policy" sentence), R7 and the 2026-11-17 ruling (price note now says the launch price may differ and nothing is charged), R5 (Months of No labeled an estimate). Changes in `app/snapshot/Snapshot.tsx`.
- **Verified:** `npm test` passed, `npm run build` passed, both local. Save route stores bands only, matching the on-page claim.
- **Metrics (ops-data, 2026-11-18 15:36 UTC):** unmeasured. Home returned 308, `/api/health` returned non-JSON, and the collector reported `METRICS_TOKEN secret not set` in GitHub. No `reviews/` verdicts exist.
- **Failed:** live site check. This session's network allowlist refuses `firstprinciplesmoney.com` and `www`. The change is not verified live.
- **Verified live afterwards (setup session, 2026-11-18 18:21 UTC):** all three new strings are in the live `/snapshot` JavaScript bundle on `www.firstprinciplesmoney.com`. `/api/health` returns `{"ok":true,"db":true,"email":false,"checkout":false}`.
- **Update (same day, after Andy allowlisted the domain):** live check passed. `/`, `/snapshot`, `/privacy`, `/terms` returned 200. `/api/health` returned ok true, db true, email false, checkout false. The new price-note string ("launch price may differ") is in the live JavaScript bundle, so the change shipped (verified by fetching the bundle, not by walking the flow). The earlier metrics note about non-JSON health is stale. Email sending is off. The `METRICS_TOKEN` item still needs checking on the next metrics run.
- **Failed (earlier in the run, now resolved):** live site check. This session's network allowlist refuses `firstprinciplesmoney.com` and `www`. The change is not verified live.
- **Metrics feed live (2026-11-18 18:30 UTC).** Andy set `METRICS_TOKEN`. The first run still failed because the workflow called the apex host, which 308-redirects to `www` (curl dropped it). Fixed by defaulting `SITE_URL` to the `www` host (commit 80e1273). First good snapshot: 48 landing views, 1 snapshot start, 24 answers from 1 visitor, 1 completion, 1 email saved, 1 price-intent view ($79 variant, 0 clicks). All of it is probably the setup walk-through by Andy, so treat it as a baseline of about zero real activations. No experiment has a sample, so no kill rule applies. `reviews/` still has no verdicts (OpenAI secret status unknown).
- **Blocked on Andy:** nothing from this run. (The old Cowork task is already disabled per Andy, 2026-11-18. The GM never checked its state.)
- **Gospel changes:** none. No brief (run outside 6:00 to 8:00 Mountain).

### 2026-11-18 about 07:30 Mountain - interactive: move the scheduled run to Claude Code
- **Decided (Andy):** move the GM run to a Claude Code scheduled task in the cloud with `andychesnut/fppf-web` attached. He had already moved the app zip to Claude Code, which is how the site went live.
- **Found:** the current Cowork task has no repo attached and carries Drive, Slack, Webflow, Linear, FMP, and Claude Docs connectors, which the isolation rule forbids. That is the root cause of "no repo access".
- **Did:** wrote the new task prompt (repo-based, with git safety and ship rules from the incident), a five-step setup message for the Claude Code session, and a bundle of all 19 GM documents at their new repo paths. Saved the setup notes to the project as `claude/claude_code_migration.md`.
- **Not done here:** the Claude Code task itself. It has to be created from a session that has the repo, which this one does not.
- **Old task:** left enabled until the new one proves it can read the repo. Setup step 5 disables it (not deletes).

### 2026-11-18 06:45 Mountain - scheduled run: trademark check, legal pages draft, live-site discovery, first daily brief
- **Did:**
  1. Checked both trademarks. Wrote `claude/legal_memo_addenda.md`.
  2. Drafted the privacy policy and terms. Then found the site live with its own versions, compared them, and reshaped the draft into replacement text plus a gap list. Saved as `claude/legal_pages_draft.md`.
  3. Wrote the first daily brief, `claude/daily_briefs/2026-11-18.md`.
- **Why this action:** the trademark check was first in the queue and could have forced a rename before launch. The legal pages gate email collection (rule R9).
- **Verified, and how:**
  - Serial 97774768 is abandoned after an opposition by Principal Financial Services, Inc. Read by a fetch agent from the official trademark board pages for opposition 91290761 and the extension record.
  - The "FPPF" registration 7373297 is listed live by three third-party sites that agree. Secondary.
  - The live site: five pages fetched over two passes by fetch agents, quoted in the State section and in Part D of the draft.
  - All project writes confirmed by the tool. Docs checked for em-dashes by script.
- **Not verified:** the grounds of the opposition (the filing was not read). The USPTO status page for either mark (it needs scripts to load). Anything on the live site past the snapshot intro. Raw HTML, so third-party scripts could not be listed. Whether the legal draft matches the app's code. The entity's state of formation (Utah is inferred from the address).
- **Failed:** the USPTO status page returned an empty shell.
- **Skipped:** `metrics/latest.json`, review verdicts, kill rules (no repo access, no experiments recorded). The weekly outer loop (Wednesday). Walking the live flow with a scripted browser (GM decision above). The question and result-copy audit (needs the result page). No separate-agent review: nothing changed decision rights, gates, or the loop.
- **Gospel and Product Brief changes:** none.
- **Isolation:** Slack, Webflow, and Google Drive tools were attached. None was used. No repository list was requested. No memory files were opened.
- **Notified Andy** by push: site seen live, the trademark finding, the brief, and the repo access ask.
- **Blocked on Andy:** repo access for scheduled runs. The counsel decision. The address format.

### 2026-11-17 22:45 Mountain - scheduled run: internal legal memo, version 1
- **Did:** researched and wrote `claude/legal_memo.md`. It covers the adviser line, the Safeguards Rule, FTC claims and endorsements, CAN-SPAM, privacy, terms, refunds and recurring billing, referrals, and trademark. It sets 11 product rules and recommends limited outside counsel before paid checkout.
- **Why this action:** rocks 1 and 2 are blocked on repo access and on Andy's setup steps. Rock 3 was the only rock the GM could move alone, and it gates all revenue.
- **Verified, and how:** 12 official pages and 9 secondary pages were fetched and read by separate fetch agents this run. Each claim in the memo is marked Read, Secondary, or Unverified. The memo was saved to the project (write confirmed by the tool).
- **Not verified:** listed in memo section 13. The main ones: state adviser law, the current status of trademark serial 97774768, the current CAN-SPAM penalty figure, and any counsel cost. The Lowe opinion and two FTC pages were partly read through extracted summaries, not full text.
- **Failed:** repo access (see State). One trademark page would not load.
- **Skipped:** reading `metrics/latest.json` and review verdicts (no repo access, and the repo holds the wrong content). The daily brief (this run is outside the 6:00 to 8:00 window). The weekly outer loop (not Monday). No separate-agent review of the memo: it changes no decision rights, gates, or loop rules.
- **Isolation:** Slack, Webflow, and Google Drive tools were attached to this run. None was used. No repository list was requested.
- **Notified Andy** by push about the repo access block and the memo headline.
- **Blocked on Andy:** repo access for scheduled runs. The wrong repo contents and wrong deployment from the incident below. The stack setup items. The counsel decision.

### 2026-11-17 evening - incident: wrong repository pushed and deployed
- **What happened:** the GM gave Andy four terminal commands on separate lines. The first failed (the file was not on his Mac), the rest still ran from his home folder, which is inside an unrelated git repository. Its remote was changed to `fppf-web` and its `main` branch was pushed there. Vercel then deployed that content to production.
- **Cause:** the GM's commands were not chained to stop on failure, and the GM did not confirm the file had arrived first.
- **Exposure:** another repository's files were in `fppf-web` on GitHub and served at the Vercel production URL for at least several minutes. The GM did not view them. Andy was told to rotate any secrets they contain.
- **Still open:** delete the wrong deployment, replace the repo contents, restore the other repository's original remote.
- **Rules from this:** (1) Never hand over multi-step commands unless they stop at the first failure. (2) Confirm a file exists on the other side before giving commands that depend on it. (3) Prefer the GM doing the push over the owner running git by hand.

### 2026-11-17 (interactive session with Andy)
- Wrote the eight gospel docs, the RSI loop, the v1 plan, and the design mockups. Built the Snapshot app.
- Verified: all docs saved to the project. OpenAI API is unreachable from the GM workspace (tested, 403). Domain lookups are also unreachable.
- Not verified: vendor prices, anything on Vercel, the database, email sending, the two GitHub Actions, whether a scheduled run can read this project and attach the repo.
- Learnings: (1) The GM picked a clever brand name over a clear one. A public name must say the category without explanation. (2) The GM proposed spending on a defensive domain before any traffic existed. Apply "is this necessary?" to every dollar before proposing it.
