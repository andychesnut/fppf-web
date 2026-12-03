# Privacy policy and terms: changes for the platform, draft 1 (2026-12-03)

**Status:** a draft for the Principal's review. Not live. The live pages (`app/privacy/page.tsx`, `app/terms/page.tsx`, last updated 2026-12-02) stay as they are until stage 2 or the paid plan ships. Stage 1 changes nothing here, because everything in stage 1 stays in the browser. The one exception is the flow-chart share image, covered in A5. Not legal advice.

**How to use it:** each block below replaces or adds one section of the live text. The public text is written in the site's voice. Placeholders in `{{ }}` are filled from Vercel variables, as today.

---

## Part A. Privacy policy

### A1. Replace "The short version"
We collect as little as we can, and we only save what you choose to save. If you create an account and save your money history, it's encrypted, and we can't read it without a key that's kept separately. We never ask for your Social Security number, your full account numbers or your bank password. We don't sell or share your personal information. You can download or delete everything at any time.

### A2. Add to "What we collect": "If you create an account"
- Your email address, and a passkey if you set one up. (A passkey lives on your device. We only hold the public half, which can't be used to sign in as you.)
- What you choose to save: your values, goals and rules; balances you type in; and transactions from statements you import (date, amount, description and the category you give it).
- If you subscribe: your plan, its dates and its status. Stripe handles your card. We never see the card number.

**What still never reaches us:**
- The statement file itself. It's read in your browser, and only the lines you choose to save are sent.
- What you write in the reflection questions. That stays on your device.

### A3. Replace "Security"
We save as little as we can, so there's less to protect. Everything travels over encrypted connections. Your saved balances, transactions, values and rules are encrypted with a key unique to you. That key is itself locked by a master key kept separately from the database. Only the owner of the service can reach the systems that hold your data, and those accounts use two-step sign-in. No system is perfectly secure. If a breach affects your information, we'll tell you as the law requires, and as quickly as we can.

### A4. Replace "How long we keep it"
We keep your account and what you saved until you delete it. If you don't sign in for 24 months, we'll email you, then delete your account 30 days later. Deleting your account erases your saved data right away. Copies in our database provider's backups expire on the provider's schedule. Purchase records are kept for 7 years, because tax law requires it.

### A5. Add to "Your choices"
- **Download everything.** Settings, then "Download my data". You get one file with everything you saved.
- **Delete everything.** Settings, then "Delete my account". It's immediate and can't be undone.
- **Share images.** A flow chart you share shows shares of your income, not amounts, and carries no name. You choose whether to make one, and it's made on your device.

### A6. Add to "Who we share it with" (table rows)

| Category | What they handle |
| --- | --- |
| Payments (Stripe) | Your card and billing details, if you subscribe |
| Bank connection (only if offered later, and only if you turn it on) | Named here before it's offered |

---

## Part B. Terms of service

### B1. Replace "1. What this is"
First Principles Money is a personal finance tool for education and self-assessment. You tell it what you stand for and what you want. It shows your income, spending and net worth from information you give it, points out where your money doesn't match the rules you set yourself, and lets you work through what-if scenarios.

### B2. Add to "2. What this is not"
- **Scenarios are hypothetical.** A scenario is arithmetic on assumptions you can see and change. Very well and very poorly cases are examples, not forecasts. They aren't the limits of what could happen.
- **Flags are your rules, not ours.** A flag means your money doesn't match a rule you wrote. It isn't a judgment, and it isn't a recommendation.
- **We don't recommend investments.** We never name or rate a security, fund or adviser.

### B3. New section: "Your account"
You're responsible for the devices and email you use to sign in. Tell us at once if you think someone else has gotten into your account. You can download or delete your data at any time (see the Privacy Policy).

### B4. New section: "Paid plan" (only when checkout is on)
- **Price and billing:** {{PLAN_PRICE}} per {{PLAN_PERIOD}}, charged at the start of each period until you cancel. The price, how often you're charged, and that the plan renews are shown next to the button before you pay. You agree to the renewal separately.
- **Cancel any time,** online, in two clicks: Settings, then "Cancel plan". It takes effect at the end of the period you've paid for. No phone call, no questions.
- **Reminders:** for a yearly plan, we email you 25 to 40 days before it renews with the price and how to cancel. We give you at least 30 days' notice before any price change, with how to cancel.
- **Refunds:** a full refund on request within 14 days of your first payment, or within 14 days of a yearly renewal.
- **If a payment fails,** your saved data stays and you keep the free tools.

### B5. Change "4. Who can use it"
You must be 18 or older and use the service for yourself. If you share an account with a partner, both of you must be 18 or older and agree to these terms.

---

## Part C. What the app must do for this text to be true
1. Account deletion erases rows at once, including encrypted data and data keys (test in `lib/`).
2. A download-my-data export.
3. A share image that can't contain amounts (test).
4. A renewal consent shown separately from the general terms consent, with the consent record kept (date, price shown, text shown) for 3 years after the plan ends (`01_assessment.md` section 5).
8. A written acknowledgment email after sign-up that says how to cancel.
5. Cancel online in the same place a person subscribed.
6. A renewal reminder email 25 to 40 days before each yearly renewal (Colorado's window), and a price-change notice.
7. The 24-month inactivity warning and deletion job.

## Part D. Choices the GM made in this draft
- **Renewal reminders for every yearly plan, everywhere,** rather than tracking which state requires what. It's simpler and kinder.
- **A 14-day refund on renewals too.** It costs little and removes the most common complaint about yearly plans.
- **No arbitration clause,** as before.
