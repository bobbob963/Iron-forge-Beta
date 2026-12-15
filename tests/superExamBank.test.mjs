import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { biologyTopic3Stages } from '../src/biologyTopic3.ts';
import { biologyTopics12Stages } from '../src/biologyTopics12.ts';
import { markBiologyWritten } from '../src/biologyWrittenQuestions.ts';
import { superExamBank } from '../src/superExamBank.ts';

test('exam prompts reference real Year 10 stages or released Year 11 Biology stages', () => {
  const app = readFileSync(new URL('../src/App.tsx', import.meta.url), 'utf8');
  const year10Ids = new Set(Array.from(app.matchAll(/makeTopic\(\s*['"]([^'"]+)['"]/g), match => match[1]));
  const year11Ids = new Set([...biologyTopics12Stages, ...biologyTopic3Stages].map(stage => stage.id));
  const counts = new Map();
  for (const [id, questions] of Object.entries(superExamBank)) {
    assert.ok(year10Ids.has(id) || year11Ids.has(id), id);
    const group = year11Ids.has(id) ? id.split('-')[2] : id.split('-')[0];
    counts.set(group, (counts.get(group) ?? 0) + questions.length);
  }
  for (const group of ['lang', 'lit', 'geo', 'pe', 'bio', 'dt', 'chem', 'phys', 'hist', 'rs', 't1', 't2', 't3']) {
    assert.ok(counts.get(group) >= 3, group);
  }
});

test('each original short answer passes its rubric and rejects blanks and unrelated text', () => {
  const prompts = new Set();
  for (const question of Object.values(superExamBank).flat()) {
    assert.equal(question.type, 'written');
    assert.ok(!prompts.has(question.q), question.q);
    prompts.add(question.q);
    assert.ok(markBiologyWritten(question, question.answer), question.q);
    for (const guess of ['', 'I need to revise this', '42']) {
      assert.equal(markBiologyWritten(question, guess), false, question.q);
    }
  }
});

test('exam rubrics require the specified concepts, order and units', () => {
  for (const [id, correct, incorrect] of [
    ['geo-economic-activity', 'secondary to tertiary', 'tertiary to secondary'],
    ['chem-ionic-bonding', 'MgF2', 'Mg2F'],
    ['chem-electronic-configuration', '1+', '1-'],
    ['phys-electricity', '6.0 volts', '6 A'],
    ['phys-energy-transfers', '75 per cent', '0.75%'],
    ['bio-y11-t1-chemical-digestion', 'Lipase and emulsification', 'Lipase alone'],
    ['bio-y11-t1-removing-waste', 'Antidiuretic hormone, collecting ducts', 'ADH and the glomerulus'],
    ['bio-y11-t2-lifestyle-diseases', 'CO binds to hemoglobin', 'Carbon dioxide and haemoglobin'],
    ['bio-y11-t3-crosses', '25 percent', '75%'],
  ]) {
    const [question] = superExamBank[id];
    assert.ok(markBiologyWritten(question, correct), id);
    assert.equal(markBiologyWritten(question, incorrect), false, id);
  }
});
