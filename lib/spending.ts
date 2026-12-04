// Reads a bank or card CSV export on the device. Nothing here touches the network or storage.
// The reading describes what the file shows. It never says what to do.
export type Tx = { date: string; name: string; cents: number; raw?: string };
export type Recurring = { name: string; monthly: number; months: number };
export type Reading = { ok: true; flow: CashFlow; chart: FlowChart; count: number; months: number; monthlyOut: number; recurring: Recurring[]; biggest: { name: string; amount: number }[]; recurringMonthly: number } | { ok: false; reason: string };

export const MAX_BYTES = 5_000_000;
export const MAX_ROWS = 50_000;

// Minimal CSV reader: quoted fields, doubled quotes, commas inside quotes, CRLF.
export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [], f = '', q = false;
  const s = text.replace(/^﻿/, '');
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (q) {
      if (c === '"') { if (s[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c;
    } else if (c === '"') q = true;
    else if (c === ',') { row.push(f); f = ''; }
    else if (c === '\n' || c === '\r') { if (c === '\r' && s[i + 1] === '\n') i++; row.push(f); f = ''; if (row.some((x) => x.trim())) rows.push(row); row = []; if (rows.length > MAX_ROWS) break; }
    else f += c;
  }
  row.push(f); if (row.some((x) => x.trim())) rows.push(row);
  return rows;
}

const toIso = (v: string): string | null => {
  const s = v.trim();
  let m = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(s);
  if (m) return fmt(+m[1], +m[2], +m[3]);
  m = /^(\d{1,2})\/(\d{1,2})\/(\d{2}|\d{4})/.exec(s);
  if (m) return fmt(+m[3] < 100 ? 2000 + +m[3] : +m[3], +m[1], +m[2]);
  return null;
};
const fmt = (y: number, mo: number, d: number) => (mo >= 1 && mo <= 12 && d >= 1 && d <= 31 ? y + '-' + String(mo).padStart(2, '0') + '-' + String(d).padStart(2, '0') : null);
const toCents = (v: string): number | null => {
  let s = v.trim(); if (!s) return null;
  const neg = /^\(.*\)$/.test(s) || s.startsWith('-') || /-$/.test(s);
  s = s.replace(/[^0-9.]/g, ''); if (!s || s === '.') return null;
  const n = Math.round(parseFloat(s) * 100);
  return Number.isFinite(n) ? (neg ? -n : n) : null;
};

// Merchant names carry dates, card digits and store numbers. Strip them so the same merchant groups together.
export const cleanName = (raw: string): string => {
  const t = raw.toUpperCase().replace(/\d{1,2}\/\d{1,2}(\/\d{2,4})?/g, ' ').replace(/[#*]\s*\w*\d\w*/g, ' ').replace(/\b(POS|DEBIT|PURCHASE|CARD|CHECKCARD|RECURRING|ACH|PAYMENT|SQ|TST|PP)\b/g, ' ').replace(/[^A-Z&' ]/g, ' ').replace(/\s+/g, ' ').trim();
  const words = t.split(' ').filter(Boolean).slice(0, 3).join(' ');
  return words.toLowerCase().replace(/(^|\s)\S/g, (x) => x.toUpperCase()) || 'Unknown';
};

export function toTransactions(rows: string[][]): Tx[] | null {
  if (rows.length < 2) return null;
  const head = rows[0].map((h) => h.trim().toLowerCase());
  const find = (...keys: string[]) => head.findIndex((h) => keys.some((k) => h.includes(k)));
  const di = find('date'), ni = find('description', 'merchant', 'payee', 'name', 'memo', 'details');
  let ai = head.findIndex((h) => h === 'amount' || h.includes('amount'));
  const dbi = find('debit', 'withdrawal'), cri = find('credit', 'deposit');
  if (di < 0 || ni < 0 || (ai < 0 && dbi < 0)) return null;
  const out: Tx[] = [];
  for (const r of rows.slice(1)) {
    const date = toIso(r[di] ?? ''); if (!date) continue;
    let c: number | null;
    if (ai >= 0) c = toCents(r[ai] ?? ''); else { const d = toCents(r[dbi] ?? ''); const cr = cri >= 0 ? toCents(r[cri] ?? '') : null; c = d !== null ? -Math.abs(d) : cr !== null ? Math.abs(cr) : null; }
    if (c === null || c === 0) continue;
    out.push({ date, name: cleanName(r[ni] ?? ''), cents: c, raw: r[ni] ?? '' });
  }
  return out.length ? out : null;
}

// Card exports differ on sign: many list purchases as positive. If most rows are positive, treat positive as spending.
const spendSign = (tx: Tx[]) => (tx.filter((t) => t.cents < 0).length >= tx.length / 2 ? -1 : 1);

// Money moving between the person's own accounts, or paying off a card, is not spending and not income.
// Matched on the raw description. A false match only moves a row to the "moved between accounts" line, which is shown to the person.
const TRANSFER = /\b(transfer|xfer|trnsfr|autopay|auto pay|payment thank you|online payment|e-?payment|credit card pay|card payment|crcardpmt|epay|payment received|mobile payment|to savings|from savings|to checking|from checking)\b/i;
export const isTransfer = (t: Tx): boolean => TRANSFER.test(t.raw ?? t.name);

export type Month = { month: string; income: number; spending: number; net: number };
export type CashFlow = { ok: true; hasIncome: boolean; months: Month[]; avgIncome: number; avgSpending: number; avgNet: number; transferCount: number; transferTotal: number } | { ok: false; reason: string };

// Income and spending by calendar month, with transfers and card payments set aside.
// Card files list purchases as positive and have no income, so income is only read from account exports.
export function cashFlowOf(tx: Tx[]): CashFlow {
  if (!tx.length) return { ok: false, reason: 'No rows found in that file.' };
  const sign = spendSign(tx);
  const hasIncome = sign === -1;
  const by = new Map<string, { i: number; s: number }>();
  let transferCount = 0, transferTotal = 0;
  for (const t of tx) {
    if (isTransfer(t)) { transferCount++; transferTotal += Math.abs(t.cents); continue; }
    const m = t.date.slice(0, 7), cur = by.get(m) ?? { i: 0, s: 0 };
    if (t.cents * sign > 0) cur.s += Math.abs(t.cents); else if (hasIncome) cur.i += Math.abs(t.cents);
    by.set(m, cur);
  }
  if (!by.size) return { ok: false, reason: 'Every row in that file looked like a transfer or a card payment.' };
  const keys = [...by.keys()].sort();
  const months: Month[] = [];
  let [y, mo] = [+keys[0].slice(0, 4), +keys[0].slice(5)];
  const last = keys[keys.length - 1];
  for (;;) {
    const k = y + '-' + String(mo).padStart(2, '0'), v = by.get(k) ?? { i: 0, s: 0 };
    months.push({ month: k, income: Math.round(v.i / 100), spending: Math.round(v.s / 100), net: Math.round((v.i - v.s) / 100) });
    if (k === last) break;
    mo++; if (mo > 12) { mo = 1; y++; }
  }
  const n = months.length, sum = (f: (m: Month) => number) => Math.round(months.reduce((a, m) => a + f(m), 0) / n);
  return { ok: true, hasIncome, months, avgIncome: sum((m) => m.income), avgSpending: sum((m) => m.spending), avgNet: sum((m) => m.net), transferCount, transferTotal: Math.round(transferTotal / 100) };
}

export function read(text: string): Reading {
  if (text.length > MAX_BYTES) return { ok: false, reason: 'That file is larger than 5 MB. Try a single account for a few months.' };
  const tx = toTransactions(parseCsv(text));
  if (!tx) return { ok: false, reason: 'We could not find a date, a description and an amount in that file. A bank or card export with those columns works.' };
  const sign = spendSign(tx);
  const spend = tx.filter((t) => t.cents * sign > 0 && !isTransfer(t));
  if (!spend.length) return { ok: false, reason: 'No spending rows found in that file.' };
  const monthsSet = new Set(spend.map((t) => t.date.slice(0, 7)));
  const keys = [...monthsSet].sort();
  // Use whole calendar months between first and last date, so a short file is not overstated.
  const span = Math.max(1, (+keys[keys.length - 1].slice(0, 4) - +keys[0].slice(0, 4)) * 12 + +keys[keys.length - 1].slice(5) - +keys[0].slice(5) + 1);
  const total = spend.reduce((s, t) => s + Math.abs(t.cents), 0) / 100;
  const by = new Map<string, Tx[]>();
  for (const t of spend) by.set(t.name, [...(by.get(t.name) ?? []), t]);
  const recurring: Recurring[] = [];
  for (const [name, list] of by) {
    const ms = new Set(list.map((t) => t.date.slice(0, 7)));
    if (ms.size < 3) continue;
    const amts = list.map((t) => Math.abs(t.cents)).sort((a, b) => a - b), mid = amts[Math.floor(amts.length / 2)];
    // Same merchant, about the same amount, in at least three different months.
    const steady = amts.filter((a) => Math.abs(a - mid) <= mid * 0.15).length >= Math.ceil(list.length * 0.6);
    if (steady && mid >= 500) recurring.push({ name, monthly: Math.round(mid / 100), months: ms.size });
  }
  recurring.sort((a, b) => b.monthly - a.monthly);
  const biggest = [...spend].sort((a, b) => Math.abs(b.cents) - Math.abs(a.cents)).slice(0, 5).map((t) => ({ name: t.name, amount: Math.round(Math.abs(t.cents) / 100) }));
  return { ok: true, flow: cashFlowOf(tx), chart: flowChartOf(tx.filter((t) => t.date.startsWith(latestYear(tx)))), count: spend.length, months: span, monthlyOut: Math.round(total / span), recurring: recurring.slice(0, 10), biggest, recurringMonthly: recurring.reduce((s, r) => s + r.monthly, 0) };
}

// Real monthly outflow replaces the typed "everything else" number. Bills stay as the person typed them, so the outflow minus bills is what is left. Never below zero.
export function dailyFromOutflow(monthlyOut: number, bills: number): number {
  return Math.max(0, Math.round(monthlyOut) - Math.round(bills));
}

// Flow chart: where the income went, as shares of income. Shares, not amounts, so the picture can be shared without exposing numbers.
export type FlowPart = { name: string; share: number };
export type FlowChart = { ok: true; hasIncome: boolean; parts: FlowPart[]; leftover: number; shortfall: number; from: string; to: string } | { ok: false; reason: string };

export function flowChartOf(tx: Tx[], maxParts = 6): FlowChart {
  const sign = spendSign(tx);
  if (sign !== -1) return { ok: false, reason: 'A card file has no income, so there is nothing to follow it out of. Use an account export.' };
  let income = 0, from = '', to = '';
  const by = new Map<string, number>();
  for (const t of tx) {
    if (isTransfer(t)) continue;
    const m = t.date.slice(0, 7);
    if (!from || m < from) from = m;
    if (!to || m > to) to = m;
    if (t.cents > 0) income += t.cents; else by.set(t.name, (by.get(t.name) ?? 0) + -t.cents);
  }
  const spent = [...by.values()].reduce((a, b) => a + b, 0);
  if (income <= 0 || spent <= 0) return { ok: false, reason: 'We need both income and spending rows to draw this.' };
  const sorted = [...by.entries()].sort((a, b) => b[1] - a[1]);
  const top = sorted.slice(0, maxParts), rest = sorted.slice(maxParts).reduce((s, [, v]) => s + v, 0);
  const parts: FlowPart[] = top.map(([name, v]) => ({ name, share: v / income }));
  if (rest > 0) parts.push({ name: 'Everything else', share: rest / income });
  return { ok: true, hasIncome: true, parts, leftover: Math.max(0, (income - spent) / income), shortfall: Math.max(0, (spent - income) / income), from, to };
}

// The flow chart is framed as one calendar year: the latest year in the file. Older rows are left out of the chart.
export function latestYear(tx: Tx[]): string {
  return tx.reduce((y, t) => (t.date.slice(0, 4) > y ? t.date.slice(0, 4) : y), '');
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

// "2026" for a full year, "January to November 2026" for part of one, "November 2026" for a single month.
export function periodLabel(from: string, to: string): string {
  const y = to.slice(0, 4), a = +from.slice(5), b = +to.slice(5);
  if (from.slice(0, 4) !== y) return MONTHS[a - 1] + ' ' + from.slice(0, 4) + ' to ' + MONTHS[b - 1] + ' ' + y;
  if (a === 1 && b === 12) return y;
  if (a === b) return MONTHS[a - 1] + ' ' + y;
  return MONTHS[a - 1] + ' to ' + MONTHS[b - 1] + ' ' + y;
}
