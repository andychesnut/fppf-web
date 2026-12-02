'use client';
import { useRouter } from 'next/navigation';
import { useRef, useState } from 'react';
import { track } from '@/lib/client.ts';
import { monthsText, whatIf, type Numbers } from '@/lib/onboarding.ts';
import { loadMe, saveMe, withNumbers } from '@/lib/me-store.ts';
import { today } from '@/lib/plan-store.ts';

// A working "what if" on the first screen. It starts on example numbers so there is something to see,
// and every number can be changed. Arithmetic only. Nothing typed here is sent anywhere.
const EXAMPLE: Record<keyof Numbers, string> = { pay: '4800', bills: '2600', daily: '1500', savings: '9000' };
const FIELDS: { key: keyof Numbers; label: string }[] = [
  { key: 'pay', label: 'Take-home pay a month' },
  { key: 'bills', label: "Bills you can't skip" },
  { key: 'daily', label: 'Everything else you spend' },
  { key: 'savings', label: 'Savings you could get to' },
];
const money = (n: number) => '$' + Math.abs(Math.round(n)).toLocaleString('en-US');
const digits = (s: string, max: number) => s.replace(/[^0-9]/g, '').slice(0, max);
const show = (s: string) => (s ? Number(s).toLocaleString('en-US') : '');

export function LandingTry() {
  const router = useRouter();
  const [raw, setRaw] = useState(EXAMPLE);
  const [pay, setPay] = useState('520');
  const [mine, setMine] = useState(false); // true once the person has changed one of the four numbers
  const touched = useRef(false);
  const touch = () => { if (!touched.current) { touched.current = true; track('landing_edit'); } };

  const n: Numbers = { pay: Number(raw.pay), bills: Number(raw.bills), daily: Number(raw.daily), savings: Number(raw.savings) };
  const p = Number(pay);
  const w = whatIf(n, p);
  const short = w.after.left < 0;

  function go() {
    // Carry the numbers over only if they are the person's own, not the example.
    if (mine && FIELDS.every((f) => raw[f.key] !== '')) { try { saveMe(withNumbers(loadMe(), n, today())); } catch { /* storage blocked: start fresh */ } }
    router.push('/start');
  }

  return (
    <section className="p-try" aria-label="Try a new monthly payment">
      <div className="p-try-ask">
        <label htmlFor="try-pay">What if you took on a new payment of</label>
        <div className="p-try-pay"><div className="a-money"><span aria-hidden="true">$</span><input id="try-pay" type="text" inputMode="numeric" autoComplete="off" value={show(pay)} onChange={(e) => { touch(); setPay(digits(e.target.value, 5)); }} /></div><span>a month?</span></div>
        <input className="p-try-range" type="range" min={0} max={2000} step={10} value={Math.min(p, 2000)} aria-label="New monthly payment" onChange={(e) => { touch(); setPay(e.target.value); }} />
      </div>

      <div className="a-dark" aria-live="polite">
        <p className="p-try-big"><span>{short ? "You'd be short each month by" : "You'd have left each month"}</span><strong className={short ? 'p-try-warn' : ''}>{money(w.after.left)}</strong></p>
        <p className="a-sub">Today it&apos;s {w.before.left >= 0 ? money(w.before.left) + ' left' : money(w.before.left) + ' short'}.</p>
        <div className="p-try-rows">
          <p><span>Pay going to bills you can&apos;t skip</span><strong>{w.before.billsShare}%, then {w.after.billsShare}%</strong></p>
          <p><span>If the paychecks stopped, you could cover</span><strong>{monthsText(w.before.sayNoMonths)}, then {monthsText(w.after.sayNoMonths)}</strong></p>
        </div>
      </div>

      <div className="p-try-nums">
        <p className="p-try-note">{mine ? 'Your numbers. They stay on this device.' : 'These are example numbers. Change them to yours. They stay on this device.'}</p>
        <div className="p-try-grid">
          {FIELDS.map((f) => (
            <div className="a-field" key={f.key}>
              <label htmlFor={'try-' + f.key}>{f.label}</label>
              <div className="a-money"><span aria-hidden="true">$</span><input id={'try-' + f.key} type="text" inputMode="numeric" autoComplete="off" value={show(raw[f.key])} onChange={(e) => { touch(); setMine(true); setRaw({ ...raw, [f.key]: digits(e.target.value, 9) }); }} /></div>
            </div>
          ))}
        </div>
      </div>

      <button type="button" className="a-btn" onClick={go}>{mine ? 'Keep going with my numbers' : 'See where you stand'}</button>
      <p className="p-try-note">Free. No email, no account. This is the math on the numbers above, not advice.</p>
    </section>
  );
}
