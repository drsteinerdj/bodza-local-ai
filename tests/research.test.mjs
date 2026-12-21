import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

test('Research: verify first-token totals and paired changes against each baseline', () => {
  const csv = readFileSync(new URL('../benchmark/research.csv', import.meta.url), 'utf8');
  const [header, ...lines] = csv.trim().split(/\r?\n/);
  const columns = header.split(',');
  const rows = lines.map(line => line.split(','));
  assert.equal(rows.length, 48);
  for (const language of ['hu', 'en']) {
    assert.equal(rows.filter(row => row[1] === language).length, 24);
  }
  rows.forEach((row, i) => {
    assert.equal(row.length, columns.length);
    assert.equal(Number(row[0]), i + 1);
    assert.ok(row.slice(2).every(value => value === '0' || value === '1'));
  });
  const expected = {
    baseline:[27,0,0], full_hmw_q8:[0,0,27], full_hmw_direct:[0,0,27],
    selective_hmw:[22,4,9], strict:[27,0,0], dlmf:[28,3,2],
    v07_baseline:[27,0,0], v07_q8:[30,5,2], v07_hmw_q8:[30,6,3]
  };
  assert.deepEqual(columns.slice(2), Object.keys(expected));
  for (const [name, totals] of Object.entries(expected)) {
    const index = columns.indexOf(name);
    const base = columns.indexOf(name.startsWith('v07_') ? 'v07_baseline' : 'baseline');
    const hits = rows.filter(row => row[index] === '1').length;
    const gains = rows.filter(row => row[index] === '1' && row[base] === '0').length;
    const losses = rows.filter(row => row[index] === '0' && row[base] === '1').length;
    assert.deepEqual([hits, gains, losses], totals, name);
  }
});
