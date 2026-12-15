import assert from 'node:assert/strict';
import { test } from 'node:test';
import { biologyTopics12Stages } from '../src/biologyTopics12.ts';
import { biologyTopic3Stages } from '../src/biologyTopic3.ts';
import { buildLibrary, excerpt, groupNotes, relatedNotes, searchNotes, searchTerms } from '../src/knowledge.ts';
import { layoutKnowledge } from '../src/knowledgeLayout.ts';
import { relatedStages } from '../src/relatedStages.ts';

const stages = [...biologyTopics12Stages, ...biologyTopic3Stages];
const reminders = [
  { title: 'Biology holiday revision', points: ['Cover Topics 1 and 2'] },
  { title: 'Holiday OneNote review', points: ['Check the class notes'] },
  { title: 'Specification', points: [], buttonLabel: 'Pearson specification', buttonUrl: 'https://qualifications.pearson.com/' },
];
const bio = buildLibrary(stages, reminders, 'Year 11');

test('search finds note titles, body text, references and the names of external links', () => {
  assert.equal(searchNotes(bio, ' wHAt IS Life? ')[0].title, 'What is Life?');
  assert.deepEqual(searchNotes(bio, 'stays rooted').map(n => n.title), ['What is Life?']);
  assert.deepEqual(searchNotes(bio, '4BI1 2.37').map(n => n.title), ['Aerobic Respiration']);
  assert.match(excerpt(bio[0], searchTerms('rOOted')), /rooted/);
  assert.equal(searchNotes(bio, 'Pearson')[0].buttonUrl, reminders[2].buttonUrl);
  assert.equal(searchNotes(bio, '  ').length, 28);
  assert.equal(searchNotes(bio, 'no-matches-bf69338').length, 0);
});

test('numbered topics do not match unrelated page numbers and filters narrow the results', () => {
  for (const [n, size] of [[1, 12], [2, 5], [3, 8]]) assert.equal(searchNotes(bio, 'Topic ' + n).length, size);
  assert.equal(searchNotes(bio, 'Topic 2 exercise')[0].title, 'Exercise');
  assert.equal(searchNotes(bio, '4BI1', 'Revision tasks').length, 0);
  assert.equal(groupNotes(bio).get('Revision tasks').length, 2);
  assert.equal(groupNotes(bio).get('Exam resources').length, 1);
  assert.equal(buildLibrary([], [reminders[2]], 'Year 11').length, 1);
});

test('stage and quick notes can share a title and keep separate contents', () => {
  const library = buildLibrary([stages[0]], [{ title: stages[0].title, points: ['Short summary'] }], 'Year 10 EOYs');
  assert.notEqual(library[0].id, library[1].id);
  assert.equal(searchNotes(library, 'short summary')[0].group, 'Quick notes');
  assert.equal(searchNotes(library, library[0].title).length, 2);
});

test('topic links are unique, work in both directions and stay inside the selected library', () => {
  const pairs = new Set();
  for (const [a, b] of relatedStages) {
    assert.notEqual(a, b);
    const key = [a, b].sort().join('/');
    assert.ok(!pairs.has(key), key);
    pairs.add(key);
  }
  for (const note of bio.slice(0, 25)) {
    const linked = relatedNotes(note, bio);
    assert.ok(linked.length > 0, note.title);
    for (const other of linked) assert.ok(relatedNotes(other, bio).includes(note));
    assert.deepEqual(relatedNotes(note, [note]), []);
  }
});

test('the graph has one node per result and no dangling links, including filtered and small libraries', () => {
  for (const items of [bio, searchNotes(bio, 'glucose'), bio.slice(-1)]) {
    const { nodes, edges } = layoutKnowledge(items, 'Biology', 1000, 510);
    assert.equal(nodes.filter(n => n.kind === 'note').length, items.length);
    for (const node of nodes) {
      assert.ok(node.neighbours.size);
      assert.ok(node.x >= node.width / 2 && node.x <= 1000 - node.width / 2);
      assert.ok(node.y > 0 && node.y < 510);
    }
    for (const { a, b } of edges) {
      assert.ok(nodes.includes(a) && nodes.includes(b));
      assert.ok(a.neighbours.has(b.id) && b.neighbours.has(a.id));
    }
  }
});
