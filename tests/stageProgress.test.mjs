import { test } from 'node:test';
import assert from 'node:assert/strict';
import { restoreStages, awardNextStage, openStage, resetStages } from '../src/stageProgress.ts';

const starters = { intro: true, secondTopic: true, otherYear: true };
const start = restoreStages(starters);

test('only an actual new unlock earns a highlight', () => {
  for (const [score, id] of [[99, 'next'], [100, 'secondTopic'], [100, undefined]]) {
    assert.equal(awardNextStage(start, score, id), start);
  }
  const passed = awardNextStage(start, 100, 'next');
  assert.deepEqual(passed.newStageIds, ['next']);
  assert.ok(passed.unlocked.next);
  assert.equal(start.unlocked.next, undefined);
  const opened = openStage(passed, 'next');
  assert.deepEqual(opened.newStageIds, []);
  assert.ok(opened.unlocked.next);
  assert.equal(awardNextStage(opened, 100, 'next'), opened);
});

test('opening a stage clears only its own badge across topics, years and reloads', () => {
  const first = awardNextStage(start, 100, 'next');
  const withAnother = awardNextStage(first, 100, 'elsewhere');
  const saved = restoreStages(starters, JSON.parse(JSON.stringify(withAnother)));
  assert.deepEqual(saved.newStageIds, ['elsewhere', 'next']);
  assert.equal(openStage(saved, 'intro'), saved);
  assert.deepEqual(openStage(saved, 'next').newStageIds, ['elsewhere']);
  assert.deepEqual(openStage(saved, 'elsewhere').newStageIds, ['next']);
});

test('old saves and invalid markers cannot flag a starter, a locked stage or a prior unlock', () => {
  const unlocked = { next: true, locked: false };
  assert.deepEqual(restoreStages(starters, { unlocked }).newStageIds, []);
  assert.deepEqual(restoreStages(starters, { unlocked, newStageIds: 'next' }).newStageIds, []);
  assert.deepEqual(restoreStages(starters, { unlocked, newStageIds: ['intro', 'locked', {}, 'unknown', 'next', 'next'] }).newStageIds, ['next']);
});

test('a Super Test reset clears badges in just the reset section and permits new awards', () => {
  const saved = awardNextStage(awardNextStage(start, 100, 'next'), 100, 'elsewhere');
  const reset = resetStages(saved, [{ id: 'intro' }, { id: 'next' }, { id: 'secondTopic' }], starters);
  assert.deepEqual(reset.unlocked, { ...starters, elsewhere: true });
  assert.deepEqual(reset.newStageIds, ['elsewhere']);
  assert.deepEqual(awardNextStage(reset, 100, 'next').newStageIds, ['next', 'elsewhere']);
});
