import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseCsv, cleanName, read, dailyFromOutflow, cashFlowOf, toTransactions, flowChartOf, periodLabel, latestYear } from './spending.ts';

const mk = (rows: string[]) => 'Date,Description,Amount\n' + rows.join('\n');
test('parses quotes, commas in quotes and CRLF', () => {
  assert.deepEqual(parseCsv('a,"b,c","d""e"\r\n1,2,3\r\n'), [['a', 'b,c', 'd"e'], ['1', '2', '3']]);
});
test('merchant names group together', () => {
  assert.equal(cleanName('NETFLIX.COM 12/03 #4411'), cleanName('NETFLIX.COM 01/04 #9922'));
  assert.equal(cleanName('POS DEBIT SPOTIFY USA 8844'), 'Spotify Usa');
});
test('finds steady monthly charges and ignores one-offs', () => {
  const rows = [];
  for (const m of ['2026-01', '2026-02', '2026-03', '2026-04']) { rows.push(m + '-05,NETFLIX 1234,-15.49'); rows.push(m + '-09,GYM CLUB,-40.00'); }
  rows.push('2026-02-14,AUCTION HOUSE,-900.00', '2026-03-01,PAYCHECK,3000.00');
  const r = read(mk(rows));
  assert.ok(r.ok); if (!r.ok) return;
  assert.equal(r.months, 4);
  assert.deepEqual(r.recurring.map((x) => x.name), ['Gym Club', 'Netflix']);
  assert.equal(r.recurring[0].monthly, 40);
  assert.equal(r.biggest[0].name, 'Auction House'); assert.equal(r.biggest[0].amount, 900);
  assert.equal(r.monthlyOut, Math.round((4 * 55.49 + 900) / 4));
});
test('card exports with positive purchases are read as spending', () => {
  const rows = ['2026-01-02,A STORE,20.00', '2026-01-03,B STORE,30.00', '2026-01-04,PAYMENT THANK YOU,-50.00'];
  const r = read(mk(rows)); assert.ok(r.ok); if (r.ok) assert.equal(r.count, 2);
});
test('debit and credit columns work', () => {
  const r = read('Date,Description,Debit,Credit\n01/05/2026,Rent,1200.00,\n01/06/2026,Pay,,2000.00');
  assert.ok(r.ok); if (r.ok) { assert.equal(r.count, 1); assert.equal(r.monthlyOut, 1200); }
});
test('bad files fail with a plain reason', () => {
  const a = read('hello world'); assert.equal(a.ok, false);
  const b = read('Foo,Bar\n1,2'); assert.equal(b.ok, false);
  const c = read('x'.repeat(5_000_001)); assert.equal(c.ok, false);
});
test('reading text never advises', () => {
  const r = read(mk(['2026-01-05,A,-5.00']));
  assert.doesNotMatch(JSON.stringify(r), /should|cancel|must|guarantee|—/i);
});

test('dailyFromOutflow subtracts bills and never goes below zero', () => {
  assert.equal(dailyFromOutflow(3200.4, 1500), 1700);
  assert.equal(dailyFromOutflow(900, 1500), 0);
});

test('transfers and card payments are not spending or income', () => {
  const rows = ['2026-01-01,PAYROLL ACME,3000.00', '2026-01-03,GROCERY,-200.00', '2026-01-05,ONLINE TRANSFER TO SAVINGS,-500.00', '2026-01-06,CHASE CARD AUTOPAY,-300.00',
    '2026-02-01,PAYROLL ACME,3000.00', '2026-02-04,GROCERY,-250.00', '2026-02-07,TRANSFER FROM SAVINGS,400.00'];
  const r = read(mk(rows)); assert.ok(r.ok); if (!r.ok || !r.flow.ok) return;
  assert.equal(r.monthlyOut, 225);
  assert.equal(r.flow.hasIncome, true);
  assert.deepEqual(r.flow.months, [{ month: '2026-01', income: 3000, spending: 200, net: 2800 }, { month: '2026-02', income: 3000, spending: 250, net: 2750 }]);
  assert.equal(r.flow.avgNet, 2775);
  assert.equal(r.flow.transferCount, 3); assert.equal(r.flow.transferTotal, 1200);
});
test('a quiet month in the middle shows as zero, and a spending month shows net burn', () => {
  const tx = toTransactions(parseCsv(mk(['2026-01-02,PAY,1000.00', '2026-01-03,RENT,-1500.00', '2026-03-03,RENT,-100.00'])));
  const f = cashFlowOf(tx!); assert.ok(f.ok); if (!f.ok) return;
  assert.deepEqual(f.months.map((m) => m.net), [-500, 0, -100]);
});
test('card files have no income', () => {
  const tx = toTransactions(parseCsv(mk(['2026-01-02,A STORE,20.00', '2026-01-03,B STORE,30.00', '2026-01-04,PAYMENT THANK YOU,-50.00'])));
  const f = cashFlowOf(tx!); assert.ok(f.ok); if (!f.ok) return;
  assert.equal(f.hasIncome, false); assert.equal(f.avgSpending, 50); assert.equal(f.transferCount, 1);
});
test('cash flow text never advises', () => {
  const r = read(mk(['2026-01-05,A,-5.00', '2026-01-06,PAY,50.00']));
  assert.doesNotMatch(JSON.stringify(r), /should|cancel|must|guarantee|—/i);
});

test('flow chart: shares of income, transfers left out, leftover and shortfall', () => {
  const tx = toTransactions(parseCsv(mk(['2026-01-01,PAYROLL,4000.00', '2026-01-02,LANDLORD,-1000.00', '2026-01-03,GROCER,-500.00', '2026-01-04,TRANSFER TO SAVINGS,-800.00', '2026-01-05,CAFE,-100.00'])))!;
  const c = flowChartOf(tx, 2);
  assert.ok(c.ok); if (!c.ok) return;
  assert.deepEqual(c.parts.map((p) => p.name), ['Landlord', 'Grocer', 'Everything else']);
  assert.equal(c.parts[0].share, 0.25);
  assert.ok(Math.abs(c.leftover - 0.6) < 1e-9); assert.equal(c.shortfall, 0);
});
test('flow chart: spending above income shows a shortfall; card files are refused', () => {
  const a = flowChartOf(toTransactions(parseCsv(mk(['2026-01-01,PAY,1000.00', '2026-01-02,RENT,-1500.00'])))!);
  assert.ok(a.ok); if (a.ok) { assert.equal(a.leftover, 0); assert.equal(a.shortfall, 0.5); }
  const b = flowChartOf(toTransactions(parseCsv(mk(['2026-01-02,A STORE,20.00', '2026-01-03,B STORE,30.00'])))!);
  assert.equal(b.ok, false);
});

test('flow chart is framed as the latest calendar year in the file', () => {
  const csv = 'Date,Description,Amount\n2025-12-01,PAY,1000.00\n2025-12-03,OLD RENT,-900.00\n2026-01-01,PAY,1000.00\n2026-01-03,RENT,-500.00\n2026-11-01,PAY,1000.00\n2026-11-03,RENT,-500.00';
  const r = read(csv);
  assert.ok(r.ok && r.chart.ok);
  if (!r.ok || !r.chart.ok) return;
  assert.equal(r.chart.from, '2026-01');
  assert.equal(r.chart.to, '2026-11');
  assert.ok(!r.chart.parts.some((p) => p.name.toLowerCase().includes('old rent')));
  assert.equal(Math.round(r.chart.parts[0].share * 100), 50);
});

test('period labels say exactly which months are covered', () => {
  assert.equal(periodLabel('2026-01', '2026-12'), '2026');
  assert.equal(periodLabel('2026-01', '2026-11'), 'January to November 2026');
  assert.equal(periodLabel('2026-11', '2026-11'), 'November 2026');
  assert.equal(periodLabel('2025-12', '2026-02'), 'December 2025 to February 2026');
  assert.equal(latestYear(toTransactions(parseCsv('Date,Description,Amount\n2025-05-01,A,-1\n2026-02-01,B,-1'))!), '2026');
});
