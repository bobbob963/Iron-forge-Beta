import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildSuperTest, questionResults, reviewKey, reviewWeights } from '../src/adaptiveSuperTest.ts';
import { readRecallHistory, mergeRecallHistory } from '../src/revisionResults.ts';
import { biologyTopics12Stages } from '../src/biologyTopics12.ts';
import { biologyTopic3Stages } from '../src/biologyTopic3.ts';
import { biologySuperTest } from '../src/biologySuperTest.ts';
import { superExamBank } from '../src/superExamBank.ts';

const stages = [...biologyTopics12Stages, ...biologyTopic3Stages];
const paper = (history = [], random = Math.random) => buildSuperTest({ stages, history, exams: superExamBank, biologyFinals: biologySuperTest, random });
const first = stages[0];
const key = reviewKey(first.id, first.questions[0]);
const mark = (q, input) => q.answer === input;
const missed = { at: 10, percent: 0, id: 'a', questions: questionResults(first.questions, { 0: 'wrong', 1: ' ' }, mark, first.id) };
const corrected = { at: 20, percent: 100, id: 'b', questions: questionResults(first.questions, { 0: first.questions[0].answer }, mark, first.id) };

test('only attempted question outcomes are saved, scoped by subject and year', () => {
  assert.deepEqual(missed.questions, [{ key, correct: false }]);
  assert.equal(reviewKey('other-stage', first.questions[0]) === key, false);
  const restored = readRecallHistory(JSON.parse(JSON.stringify({'Year 11': {bio: [missed]}})));
  const merged = mergeRecallHistory(restored, { 'Year 11': { bio: [missed, corrected] } });
  assert.equal(merged['Year 11'].bio.length, 2);
  const test = paper(merged['Year 11'].bio);
  const retry = test.find(q => q.reviewKey === key);
  assert.equal(retry.q, first.questions[0].q);
  assert.equal(retry.isReview, true);
  assert.deepEqual(retry.options, first.questions[0].options);
  assert.equal(retry.type, 'multiple-choice');
  assert.equal(paper(merged['Year 11'].physics).some(q => q.isReview), false);
  assert.equal(paper(merged['Year 10 EOYs']?.bio).some(q => q.isReview), false);
});

test('mistakes increase priority and subsequent correct answers reduce it', () => {
  const weight = h => reviewWeights(h).get(key) ?? 0;
  assert.ok(weight([missed, missed]) > weight([missed]));
  assert.ok(weight([missed]) > weight([missed, corrected]));
  assert.ok(weight([missed, corrected]) > 0);
  assert.equal(weight([missed, corrected, corrected, corrected]), 0);
  assert.equal(weight([{ at: 5, percent: 0 }, { questions: [null, {}] }]), 0);
});

test('a new profile gets broad coverage with original exam-style work, no invented mistakes or duplicate prompts', () => {
  const variants = new Set();
  for (let i=0;i<24;i++) {
    const test = paper([{at: 10, percent: 50}]);
    assert.equal(test.length, 25);
    assert.equal(new Set(test.map(q => q.q)).size, 25);
    assert.equal(new Set(test.map(q => q.stageId)).size, 25);
    assert.equal(test.filter(q => q.examStyle).length, 7);
    assert.ok(test.every(q => !q.isReview));
    variants.add(test.map(q => q.q).join('|'));
  }
  assert.ok(variants.size > 1);
});

test('frequent misses win more places than occasional misses when review slots are limited', () => {
  const candidates = Array.from({length:12}, (_,i) => ({
    id: 'stage-' + i, title: 'Stage '+i,
    questions: [{q: 'Question '+i, answer: 'goal', options: ['goal','miss']}, {q:'More '+i, answer:'again'}],
  }));
  const keys = candidates.map(stage => reviewKey(stage.id,stage.questions[0]));
  const history = [{questions: keys.map(key => ({key,correct:false}))}, ...Array.from({length:4},()=>({questions:[{key:keys[0],correct:false}]}))];
  const exams = Object.fromEntries(candidates.map(({id}) => [id,[{q:'Apply '+id, answer:'Yes',type:'written'}]]));
  let seed = 758521;
  const random = () => (seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296;
  const counts = [0,0];
  for(let i=0;i<300;i++){
    const quiz = buildSuperTest({stages:candidates, exams, history, random});
    assert.equal(quiz.length, 12);
    assert.ok(quiz.filter(q => q.examStyle).length >= 3);
    for (const j of [0,1]) if (quiz.some(q => q.reviewKey === keys[j])) counts[j]++;
  }
  assert.ok(counts[0] > counts[1] * 1.2, counts.join('/'));
});

test('a missed exam question keeps its rubric and cannot cross year boundaries', () => {
  const exam = paper().find(q => q.examStyle);
  const results = questionResults([exam], {0:'wrong'}, mark);
  const repeat = paper([{questions:results}]).find(q => q.reviewKey===exam.reviewKey);
  assert.equal(repeat.isReview,true);
  assert.equal(repeat.examStyle,true);
  assert.equal(repeat.marks,exam.marks);
  assert.deepEqual(buildSuperTest({stages:[], history:[missed], exams:superExamBank}),[]);
});
