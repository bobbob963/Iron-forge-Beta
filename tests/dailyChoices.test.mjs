import test from 'node:test';
import assert from 'node:assert/strict';
import { dailyChoices } from '../src/dailyChoices.ts';

const years = ['Year 10 EOYs', 'Year 11'];
const topics = years.map(section => ({ section, questions: ['Example'] }));
const chemistry = { id: 'chemistry', title: 'Chemistry', topics: [topics[0]] };
const biology = { id: 'bio', title: 'Bio', topics };
const empty = { id: 'none', title: 'Empty', topics: [{ section: years[1], questions: [] }] };

test('Daily offers the same subject in another year before other subjects in the current year', () => {
  const options = dailyChoices([biology, empty, chemistry], 'chemistry', years[1], years);
  assert.deepEqual(options, [
    { subjectId: 'chemistry', title: 'Chemistry', year: years[0] },
    { subjectId: 'bio', title: 'Biology', year: years[1] },
  ]);
});

test('Daily respects subject preferences and never offers a bank with no questions', () => {
  assert.deepEqual(dailyChoices([chemistry], 'chemistry', years[1], years).map(c => c.subjectId), ['chemistry']);
  assert.deepEqual(dailyChoices([empty], 'none', years[1], years), []);
  assert.deepEqual(dailyChoices([empty, biology], 'none', years[1], years).map(c => c.year), [years[1]]);
});
