/* The dashboard can be read for one chosen month (?month=YYYY-MM), not only the one running now:
   last month's expenses and incomes, imported after it ended, have to be visible on their own. */
const test = require('node:test');
const assert = require('node:assert/strict');
const { startServer } = require('./helpers');

const ym = (back) => { const d = new Date(); d.setUTCDate(1); d.setUTCMonth(d.getUTCMonth() - back); return d.toISOString().slice(0, 7); };

test('stats for a chosen month', async (t) => {
  const api = await startServer();
  t.after(() => api.stop());
  const last = ym(1), before = ym(2);
  for (const [date, amount] of [[`${last}-10`, 300], [`${before}-10`, 100]]) {
    assert.equal((await api.post('/api/expenses', { date, amount, category: 'Groceries', note: 't' })).status, 200);
    assert.equal((await api.post('/api/incomes', { date, amount: amount * 10, source: 'Salariu' })).status, 200);
  }

  await t.test('last month reads only last month, compared to the month before it', async () => {
    const s = (await api.get(`/api/stats?months=1&month=${last}`)).body;
    assert.equal(s.month, last);
    assert.equal(s.startMonth, last);
    assert.equal(s.spent, 300);
    assert.equal(s.income, 3000);
    assert.equal(s.prev.spent, 100);
    assert.equal(s.prev.income, 1000);
    assert.deepEqual(s.trend.map((x) => x.m), [last]);
  });

  await t.test('a three-month window can end at a past month', async () => {
    const s = (await api.get(`/api/stats?months=3&month=${last}`)).body;
    assert.equal(s.startMonth, ym(3));
    assert.equal(s.spent, 400);
  });

  await t.test('no month, a malformed one or a future one means this month', async () => {
    for (const q of ['', '&month=nope', '&month=2999-01']) {
      const s = (await api.get(`/api/stats?months=1${q}`)).body;
      assert.equal(s.month, ym(0));
      assert.equal(s.spent, 0);
    }
  });
});
