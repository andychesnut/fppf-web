import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseCsv, cleanName, read, dailyFromOutflow } from './spending.ts';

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
