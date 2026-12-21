import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { runs, tasks, score } from '../benchmark/score.mjs';
import { time, numericList } from '../src/quantities.mjs';

test('Frozen benchmark and paired weights', () => {
  const bytes = readFileSync(new URL('../benchmark/tasks.mjs', import.meta.url));
  assert.equal(createHash('sha256').update(bytes).digest('hex'),
    'adf2bbf8879748e92e266e143de3c92cec46f3931219529fa6d6671d55cd771a');
  assert.equal(tasks.length, 63);
  assert.equal(runs.length, 4);
  assert.equal(runs[0].sha256, runs[1].sha256);
  assert.deepEqual(runs.map(r => r.baseOnly), [false, true, true, true]);
});

for (const [index, run] of runs.entries()) {
  test('Verify all 63 records in run ' + (index + 1), () => {
    const sums = {hu:0, en:0, js:0};
    assert.equal(run.answers.length, tasks.length);
    tasks.forEach((task, i) => {
      const row = run.answers[i];
      assert.equal(row.name, task.name);
      assert.equal(row.key, task.key);
      assert.equal(score(task, row), row.points);
      sums[row.key] += row.points;
    });
    assert.deepEqual(sums, run.scores);
    assert.deepEqual(Object.values(sums), [[17,19,12],[8,18,10],[8,18,12],[9,14,12]][index]);
  });
}

test('Nine new HU hits, no lost hits', () => {
  const changes = tasks.slice(0,30).map((_,i) => runs[0].answers[i].points - runs[1].answers[i].points);
  assert.equal(changes.filter(x => x > 0).length, 9);
  assert.ok(changes.every(x => x >= 0));
});

test('Run the two extracted solvers on all six routed prompts', () => {
  let checked = 0;
  runs[0].answers.forEach(({method,answer}, i) => {
    if (!['numericList','time'].includes(method)) return;
    const solve = method === 'time' ? time : numericList;
    assert.equal(solve(tasks[i].prompt.toLowerCase()), answer);
    checked++;
  });
  assert.equal(checked, 6);
});

test('Midnight rollover, duplicates, unknown prompts and malformed JSON', () => {
  assert.equal(time('23:55 után 10 perccel mennyi az idő?'), '00:05');
  assert.equal(numericList('növekvő json: 2, -3, 2'), '[-3,2,2]');
  assert.equal(time('szia'), undefined);
  assert.equal(numericList('csak szöveg'), undefined);
  assert.equal(score({expected:[1]}, {answer:'[1'}), 0);
  assert.throws(() => score({key:'js', expected:[1]}, {matches:[1]}));
});
