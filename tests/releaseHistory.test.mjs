import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getUpdateStops, releases } from '../src/releaseNotes.ts';

const key = 'ironForgeReleaseSeen';
const [latest, previous, initial] = releases;

function storage(value, readOnly = false) {
  return {
    getItem(name) { assert.equal(name, key); return value ?? null; },
    setItem(name, next) {
      assert.equal(name, key);
      if (readOnly) throw new Error('Read only');
      value = next;
    },
  };
}

// A new module instance models a page reload while the same browser stores survive.
let visit = 0;
function openPage(t, local = storage(), session = storage()) {
  globalThis.window = {
    get localStorage() { if (!local) throw new Error('Blocked'); return local; },
    get sessionStorage() { if (!session) throw new Error('Blocked'); return session; },
  };
  t.after(() => { delete globalThis.window; });
  return import('../src/releaseNotes.ts?visit=' + ++visit);
}

test('release history is newest first and tour stops follow the displayed highlights once', () => {
  const ids = releases.map(r => r.id);
  assert.deepEqual(ids, ids.toSorted((a, b) => b.localeCompare(a, 'en', { numeric: true })));
  assert.equal(new Set(ids).size, ids.length);
  const firstThree = releases.filter(r => /^2026-12-15\.[123]$/.test(r.id));
  assert.equal(firstThree.length, 3);
  assert.deepEqual(getUpdateStops(firstThree.slice(0, 1)), ['super', 'updates']);
  assert.deepEqual(getUpdateStops(firstThree.slice(0, 2)), ['super', 'updates', 'effects', 'gallery']);
  assert.deepEqual(getUpdateStops(firstThree), ['super', 'updates', 'effects', 'gallery', 'biology', 'calm']);
  const titles = firstThree.flatMap(r => r.changes.map(change => change.title));
  assert.equal(new Set(titles).size, titles.length);
});

test('a first visit or an unknown old marker gets all available highlights', async t => {
  for (const marker of [null, 'legacy-build', '2026-11-01.9']) {
    const { getMissedReleases, releases } = await openPage(t, storage(marker));
    assert.equal(getMissedReleases(), releases);
  }
});

test('return visits include only missed updates and the batch is stable until shown', async t => {
  for (const [count, { id: marker }] of releases.entries()) {
    const local = storage(marker);
    const page = await openPage(t, local);
    const missed = page.getMissedReleases();
    assert.equal(page.getMissedReleases(), missed);
    assert.deepEqual(missed.map(r => r.id), releases.slice(0, count).map(r => r.id));
    page.rememberRelease();
    assert.equal(missed.length, count);
    assert.equal(local.getItem(key), latest.id);
    assert.deepEqual((await openPage(t, local)).getMissedReleases(), []);
  }
});

test('the most recent store wins and replaying history never regresses a newer marker', async t => {
  for (const [a, b] of [[initial.id, previous.id], [previous.id, initial.id]]) {
    const page = await openPage(t, storage(a), storage(b));
    assert.deepEqual(page.getMissedReleases().map(r => r.id), [latest.id]);
  }
  const futureId = latest.id.split('.')[0] + '.1000';
  const future = storage(futureId);
  const page = await openPage(t, future);
  assert.deepEqual(page.getMissedReleases(), []);
  page.rememberRelease();
  assert.equal(future.getItem(key), futureId);
});

test('session storage works with blocked or read-only local storage', async t => {
  for (const local of [null, storage(initial.id, true)]) {
    const session = storage();
    const page = await openPage(t, local, session);
    assert.ok(page.getMissedReleases().length);
    page.rememberRelease();
    assert.equal(session.getItem(key), latest.id);
    assert.deepEqual((await openPage(t, local, session)).getMissedReleases(), []);
  }
});

test('when both stores are blocked, a visit can still remember and replay the updates', async t => {
  const page = await openPage(t, null, null);
  assert.equal(page.getMissedReleases(), page.releases);
  page.rememberRelease();
  assert.deepEqual(page.getMissedReleases(), []);
  assert.equal(page.releases.length, releases.length);
});

test('Update 4 includes the Daily walkthrough and a complete optional report', () => {
  const daily = releases.find(entry => entry.id === '2026-12-15.4');
  assert.deepEqual(getUpdateStops([daily]), ['daily']);
  assert.equal(getUpdateStops(releases).filter(stop => stop === 'daily').length, 1);
  const report = daily.report.map(item => item.title).join(' ');
  for (const section of ['Daily Tests', 'Biology', 'Holiday', 'Super Test', 'mistakes', '52 new', 'Themes', 'Update notes']) {
    assert.ok(report.includes(section), section);
  }
});

test('returning from Update 4 highlights just the new theme setting', async t => {
  const { getMissedReleases } = await openPage(t, storage('2026-12-15.4'));
  const newEntries = getMissedReleases().filter(r => r.id === '2026-12-15.5');
  assert.deepEqual(getUpdateStops(newEntries), ['background']);
  assert.equal(getUpdateStops(releases).filter(stop => stop === 'background').length, 1);
});
