'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { track } from '@/lib/client.ts';
import { loadMe, saveMe } from '@/lib/me-store.ts';
import { MAX_ITEMS } from '@/lib/review.ts';
import { FlowChart } from './FlowChart.tsx';
import { MAX_BYTES, dailyFromOutflow, read, type Reading } from '@/lib/spending.ts';

const money = (n: number) => '$' + Math.round(n).toLocaleString('en-US');

// The file is read in this browser tab. It is never sent anywhere. Only what the person adds to their review is saved, and only on this device.
export function Spending() {
  const [r, setR] = useState<Reading | null>(null);
  const [added, setAdded] = useState(0);
  const [used, setUsed] = useState(false);
  const [bankAsked, setBankAsked] = useState(false);
  useEffect(() => { track('spending_view'); track('bank_interest_view'); }, []);

  async function onFile(f: File | undefined) {
    setAdded(0);
    setUsed(false);
    if (!f) return;
    if (f.size > MAX_BYTES) { setR({ ok: false, reason: 'That file is larger than 5 MB. Try a single account for a few months.' }); return; }
    const out = read(await f.text());
    setR(out);
    if (out.ok) track('spending_read');
  }
  function addAll() {
    if (!r || !r.ok) return;
    const me = loadMe();
    const have = new Set(me.review.items.map((i) => i.name.trim().toLowerCase()));
    const fresh = r.recurring.filter((x) => !have.has(x.name.toLowerCase())).map((x) => ({ name: x.name, monthly: x.monthly }));
    const items = [...me.review.items, ...fresh].slice(0, MAX_ITEMS);
    saveMe({ ...me, review: { ...me.review, items } });
    setAdded(items.length - me.review.items.length);
    track('spending_added');
  }

  function useInWhatIf() {
    if (!r || !r.ok) return;
    const me = loadMe();
    if (!me.numbers) return;
    saveMe({ ...me, numbers: { ...me.numbers, daily: dailyFromOutflow(r.monthlyOut, me.numbers.bills) } });
    setUsed(true);
    track('spending_used');
  }
  const haveNumbers = typeof window !== 'undefined' && !!loadMe().numbers;

  return (
    <main className="a-screen">
      <Link href="/home" className="a-back">Home</Link>
      <h1 className="a-h1">See where it actually goes.</h1>
      <p className="a-help">Choose a CSV export from your bank or card. It is read in this browser tab. It is not uploaded and we do not keep it. Close the tab and it is gone.</p>
      <div className="a-card a-form">
        <div className="a-field"><label htmlFor="csv">CSV file</label><input id="csv" type="file" accept=".csv,text/csv" onChange={(e) => onFile(e.target.files?.[0])} /></div>
      </div>

      <section className="a-card a-cta">
        <div>
          <h2>Connect your bank</h2>
          <p className="a-help">{bankAsked ? 'Not available yet, and we have not built it. Your tap was counted, nothing else: no name, no account, no details. Until then, a CSV file works and never leaves this tab.' : 'Not available yet. Tap to tell us you would want it. We count the tap and nothing else.'}</p>
        </div>
        {bankAsked ? null : <button type="button" className="a-btn" onClick={() => { setBankAsked(true); track('bank_interest_click'); }}>I would use this</button>}
      </section>

      {r && !r.ok ? <p className="a-note" role="alert">{r.reason}</p> : null}

      {r && r.ok ? (
        <>
          <div className="a-dark">
            <span className="a-label">Across {r.months} {r.months === 1 ? 'month' : 'months'} in the file</span>
            <p className="a-big"><span>About this much went out each month</span><strong>{money(r.monthlyOut)}</strong></p>
            <p className="a-sub">From {r.count.toLocaleString('en-US')} purchases and payments, not counting transfers between your accounts or card payments.</p>
          </div>
          {r.flow.ok ? (
            <div className="a-card a-rows">
              <div className="a-cardhead"><h2>{r.flow.hasIncome ? 'Money in and out, by month' : 'Spending by month'}</h2></div>
              {r.flow.months.slice(-12).map((m) => (
                <div key={m.month} className="a-row a-pair"><span>{m.month}</span><strong>{r.flow.ok && r.flow.hasIncome ? money(m.income) + ' in, ' + money(m.spending) + ' out, ' + (m.net < 0 ? 'net burn ' + money(-m.net) : 'net ' + money(m.net)) : money(m.spending) + ' out'}</strong></div>
              ))}
              {r.flow.hasIncome ? <div className="a-row a-pair"><span>Average month</span><strong>{money(r.flow.avgIncome)} in, {money(r.flow.avgSpending)} out, {r.flow.avgNet < 0 ? 'net burn ' + money(-r.flow.avgNet) : 'net ' + money(r.flow.avgNet)}</strong></div> : <p className="a-help">This looks like a card file, so it shows spending only. An account export also shows income.</p>}
              {r.flow.transferCount ? <p className="a-help">Set aside as moves between your own accounts or card payments, not counted as spending or income: {r.flow.transferCount} rows, about {money(r.flow.transferTotal)}. If a row was set aside by mistake, the totals above are off by that much.</p> : null}
              {r.flow.months.length > 12 ? <p className="a-help">Showing the latest 12 months.</p> : null}
            </div>
          ) : null}
          <FlowChart chart={r.chart} />
          {r.recurring.length ? (
            <div className="a-card a-rows">
              <div className="a-cardhead"><h2>Charges that repeat</h2></div>
              {r.recurring.map((x) => <div key={x.name} className="a-row a-pair"><span>{x.name}</span><strong>{money(x.monthly)} a month</strong></div>)}
              <div className="a-row a-pair"><span>Together</span><strong>{money(r.recurringMonthly)} a month</strong></div>
            </div>
          ) : <p className="a-help">No charge showed up in three or more months at about the same amount.</p>}
          <div className="a-card a-rows">
            <div className="a-cardhead"><h2>Largest single payments</h2></div>
            {r.biggest.map((x, i) => <div key={i} className="a-row a-pair"><span>{x.name}</span><strong>{money(x.amount)}</strong></div>)}
          </div>
          {r.recurring.length ? (
            <section className="a-card a-cta">
              <div><h2>Would you choose them again today?</h2><p className="a-help">Add the repeating charges to your review and answer for each one.</p></div>
              {added ? <Link href="/keep" className="a-btn">Open review</Link> : <button type="button" className="a-btn" onClick={addAll}>Add to review</button>}
            </section>
          ) : null}
          <section className="a-card a-cta">
            <div><h2>Try a new payment on your real spending</h2><p className="a-help">{haveNumbers ? 'Use this file for "everything else you spend" (about ' + money(r.monthlyOut) + ' a month out, less your bills). Saved on this device only.' : 'Add your four numbers in What if first, then come back and use this file.'}</p></div>
            {used ? <Link href="/what-if" className="a-btn">Open What if</Link> : haveNumbers ? <button type="button" className="a-btn" onClick={useInWhatIf}>Use it</button> : <Link href="/what-if" className="a-btn">Open What if</Link>}
          </section>
          <p className="a-note">This describes the file you chose. It is not advice, and it is your call what to do about any of it.</p>
        </>
      ) : null}
    </main>
  );
}
