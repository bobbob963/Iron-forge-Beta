import assert from 'node:assert/strict';
import { test } from 'node:test';
import { activePaper, createQuestionTimer, idleSeconds } from '../src/questionTime.ts';
import { addRevisionTime, activitySummary, mondayStart, restoreActivity, selectYear } from '../src/revisionActivity.ts';

const all = { blocked: false, stage: 'chapter-1', daily: 0, superTest: true };

test('browsing and tours are never timed, even with a quiz in memory', () => {
  for (const view of ['general', 'stages', 'home', 'settings', 'themes', 'dailyPreview', 'topicPreview']) {
    assert.equal(activePaper(view, all), null);
  }
  for (const view of ['topic', 'daily', 'superTest']) {
    assert.equal(activePaper(view, { ...all, blocked: true }), null);
  }
});

test('only the visible unmarked paper starts, including Daily run zero', () => {
  assert.equal(activePaper('topic', all), 'stage/chapter-1');
  assert.equal(activePaper('daily', all), 'daily/0');
  assert.equal(activePaper('superTest', all), 'superTest');
  assert.equal(activePaper('topic', { ...all, stage: null }), null);
  assert.equal(activePaper('daily', { ...all, daily: null }), null);
  assert.equal(activePaper('superTest', { ...all, superTest: false }), null);
});

test('a late tick credits at most one minute of reading, then only question activity restarts it', () => {
  const timer = createQuestionTimer();
  assert.equal(idleSeconds, 60);
  timer('focus', 2000);
  assert.deepEqual(timer('tick', 182000), { status: 'idle', elapsed: 60000, from: 2000 });
  assert.equal(timer('pause', 183000).elapsed, 0);
  assert.equal(timer('focus', 184000).status, 'idle');
  assert.equal(timer('tick', 190000).elapsed, 0);
  assert.equal(timer('activity', 191000).status, 'running');
  assert.deepEqual(timer('tick', 192000), { status: 'running', elapsed: 1000, from: 191000 });
});

test('fresh input extends thinking time without losing fractions or crediting an idle gap', () => {
  const timer = createQuestionTimer();
  timer('focus', 100);
  assert.equal(timer('activity', 50100).elapsed, 0);
  assert.equal(timer('tick', 60600).elapsed, 60500);
  assert.deepEqual(timer('activity', 999000), { status: 'running', elapsed: 49500, from: 60600 });
  assert.equal(timer('pause', 999375).elapsed, 375);
  assert.equal(timer('pause', 999999).elapsed, 0);
  timer('focus', 1200000);
  assert.equal(timer('tick', 1200625).elapsed, 625);
});

test('only active seconds feed weekly totals and trigger a break, including over Monday midnight', () => {
  const year = 'Year 11';
  const start = new Date(2026, 11, 13, 23, 59, 30).getTime();
  let ledger = restoreActivity(null, year, 120);
  const timer = createQuestionTimer();
  function measure(event, now) {
    const { from, elapsed } = timer(event, now);
    if (elapsed) ledger = addRevisionTime(ledger, year, 'bio', 120, start + from, elapsed);
    return selectYear(ledger, year, 120);
  }
  measure('focus', 0);
  assert.equal(measure('tick', 900000).breakEndsAt, null);
  measure('activity', 930000);
  assert.equal(measure('pause', 960000).revisionSeconds, 90);
  measure('focus', 990000);
  assert.equal(measure('tick', 1019000).breakEndsAt, null);
  const done = measure('tick', 1021000);
  assert.equal(done.breakEndsAt, 0);
  assert.equal(done.revisionSeconds, 120);
  assert.equal(activitySummary(done, mondayStart(start), 'bio').weekSeconds, 30);
  assert.equal(activitySummary(done, mondayStart(start + 60000), 'bio').weekSeconds, 90);
  assert.equal(activitySummary(done, mondayStart(start + 60000), 'bio').lifetimeSeconds, 120);
});
