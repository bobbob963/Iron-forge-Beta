import { test } from 'node:test';
import assert from 'node:assert/strict';
import { accuracy, rankScores, topicScores } from '../src/topicAccuracy.ts';
import { questionResults, reviewKey } from '../src/adaptiveSuperTest.ts';
import { biologyTopics12Stages } from '../src/biologyTopics12.ts';
import { biologyTopic3Stages } from '../src/biologyTopic3.ts';
import { superExamBank } from '../src/superExamBank.ts';
import { readRecallHistory, mergeRecallHistory } from '../src/revisionResults.ts';

const stages = [...biologyTopics12Stages, ...biologyTopic3Stages];
const [first, second] = stages;
const third = biologyTopic3Stages[0];
const mark = (item, answer) => answer === item.answer;
const firstItem = first.questions[0];
const key = reviewKey(first.id, firstItem);
const stage = { id: 'stage', at: 1, percent: 33, questions: questionResults(first.questions,
  { 0: 'incorrect', 1: first.questions[1].answer, 2: '   ' }, mark, first.id) };
const daily = { id: 'daily', at: 2, percent: 10, questions: questionResults([
  { ...firstItem, q: 'Reworded', reviewKey: key },
  { ...second.questions[0], reviewKey: reviewKey(second.id, second.questions[0]) },
  { q: 'Unlinked extra', answer: 'yes' },
], { 0: firstItem.answer, 1: 'incorrect', 2: 'yes' }, mark) };

test('counts each attempted question and retry in its topic and stage, excluding blanks and unlinked Daily extras', () => {
  const [topic1, topic2, topic3] = topicScores(stages, [stage, daily]);
  assert.equal(topic1.title, first.topicGroup);
  assert.deepEqual([topic1.correct, topic1.attempted], [2, 4]);
  assert.equal(accuracy(topic1), 0.5);
  assert.equal(accuracy(topic1.stages[0]), 2 / 3);
  assert.equal(accuracy(topic1.stages[1]), 0);
  assert.equal(accuracy(topic2), null);
  assert.equal(accuracy(topic3), null);
});

test('a mixed Super Test credits each original topic, including exam questions', () => {
  const examStage = stages.find(s => s.topicGroup === first.topicGroup && superExamBank[s.id]?.length);
  const exam = superExamBank[examStage.id][0];
  const questions = questionResults([
    { ...exam, reviewKey: reviewKey(examStage.id, exam) },
    { ...third.questions[0], reviewKey: reviewKey(third.id, third.questions[0]) },
  ], { 0: 'wrong', 1: third.questions[0].answer }, mark);
  const rows = topicScores(stages, [{ at: 1, percent: 50, questions }]);
  assert.deepEqual(rows.map(accuracy), [0, null, 1]);
  assert.deepEqual(rankScores(rows, false).map(accuracy), [0, 1, null]);
  assert.deepEqual(rankScores(rows, true).map(accuracy), [1, 0, null]);
  assert.deepEqual(rows.map(accuracy), [0, null, 1]);
});

test('older scores, invalid details and stages from another year or subject do not create results', () => {
  const legacy = { at: 3, percent: 100 };
  const unknown = { at: 4, percent: 75, questions: [null, {}, { key, correct: 'yes' },
    { key: 'bio-aerobic-respiration:a', correct: true }, { key: 'phys-motion-position:b', correct: false },
    { key: first.id + ':', correct: true }, { key: first.id, correct: false }] };
  assert.deepEqual(topicScores(stages, [legacy, unknown]).map(accuracy), [null, null, null]);
  assert.deepEqual(topicScores([], [stage]), []);
});

test('ties keep topic order, and a saved attempt merged from another tab counts once', () => {
  const saved = readRecallHistory({ 'Year 11': { bio: [stage] } });
  const history = mergeRecallHistory(saved, { 'Year 11': { bio: [stage, daily] } });
  const rows = topicScores(stages, history['Year 11'].bio);
  assert.equal(rows[0].attempted, 4);
  const tied = rows.map(row => ({ ...row, attempted: 2, correct: 1 }));
  assert.deepEqual(rankScores(tied, true), tied);
  assert.deepEqual(rankScores(tied, false), tied);
});
