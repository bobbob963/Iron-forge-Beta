import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import ts from 'typescript';
import { reviewKey } from '../src/adaptiveSuperTest.ts';
import { biologyTopics12Stages } from '../src/biologyTopics12.ts';
import { biologyTopic3Stages } from '../src/biologyTopic3.ts';
import { biologySuperTest } from '../src/biologySuperTest.ts';
import { biologyWrittenQuestions } from '../src/biologyWrittenQuestions.ts';
import { superExamBank } from '../src/superExamBank.ts';
import { questionExplanations } from '../src/questionExplanations.ts';

// App.tsx still owns the Year 10 multiple-choice banks. Read only their literal
// prompts so this test needs neither a browser nor a running React app.
function embeddedQuestions(add) {
  const source = readFileSync(new URL('../src/App.tsx', import.meta.url), 'utf8');
  const app = ts.createSourceFile('App.tsx', source, ts.ScriptTarget.Latest, false, ts.ScriptKind.TSX);
  function visit(node) {
    if (ts.isCallExpression(node) && node.expression.text === 'makeTopic') {
      const [id, , , , , , questions] = node.arguments;
      for (const row of questions.elements) add(id.text, { q: row.elements[0].text });
    }
    if (ts.isVariableDeclaration(node) && node.name.text === 'GCSE_DAILY_EXAM_QUESTIONS') {
      for (const subject of node.initializer.properties) {
        for (const item of subject.initializer.elements) {
          const prompt = item.properties.find(p => p.name.text === 'q');
          add('daily-' + subject.name.text, { q: prompt.initializer.text });
        }
      }
    }
    ts.forEachChild(node, visit);
  }
  visit(app);
}

test('every stage, Daily and Super Test prompt has a matching explanation', () => {
  const prompts = new Map();
  function add(stageId, question) {
    const key = reviewKey(stageId, question);
    if (prompts.has(key)) assert.equal(prompts.get(key), question.q, 'Review key collision in ' + stageId);
    prompts.set(key, question.q);
    const explanation = questionExplanations[key];
    assert.ok(explanation?.trim(), 'Missing explanation for ' + key + ' – ' + question.q);
    assert.notEqual(explanation, question.answer);
  }
  embeddedQuestions(add);
  for (const stage of [...biologyTopics12Stages, ...biologyTopic3Stages]) {
    for (const item of stage.questions) add(stage.id, item);
  }
  for (const bank of [biologyWrittenQuestions, superExamBank]) {
    for (const [stage, items] of Object.entries(bank)) for (const item of items) add(stage, item);
  }
  for (const [stage, item] of Object.entries(biologySuperTest)) add(stage, item);
  assert.deepEqual(new Set(Object.keys(questionExplanations)), new Set(prompts.keys()));
});

test('a reworded or shuffled question keeps its source explanation', () => {
  const stage = biologyTopics12Stages[0];
  const original = stage.questions[0];
  const key = reviewKey(stage.id, original);
  const daily = { ...original, q: 'Rephrased as a written question', reviewKey: key };
  const shuffled = { ...original, options: [...original.options].reverse() };
  assert.equal(reviewKey('daily-bio', daily), key);
  assert.equal(reviewKey(stage.id, shuffled), key);
  assert.match(questionExplanations[key], /sensitivity/);
});
