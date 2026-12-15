import { relatedStages } from './relatedStages.ts';

export type GeneralSection = {
  title: string; points: readonly string[]; buttonLabel?: string; buttonUrl?: string;
};
export type KnowledgeNote = GeneralSection & { id: string; group: string };
type Stage = { id: string; title: string; topicGroup: string; notes: readonly string[] };

export function buildLibrary(stages: readonly Stage[], general: readonly GeneralSection[], year: string): KnowledgeNote[] {
  const notes = stages.map(stage => ({
    id: stage.id, title: stage.title, group: stage.topicGroup, points: stage.notes,
  }));
  const other = general.map(section => ({
    ...section, id: 'general-' + section.title,
    group: section.buttonUrl ? 'Exam resources' : year === 'Year 11' ? 'Revision tasks' : 'Quick notes',
  }));
  return [...notes, ...other];
}

export function groupNotes(notes: readonly KnowledgeNote[]) {
  const groups = new Map<string, KnowledgeNote[]>();
  for (const note of notes) {
    if (!groups.has(note.group)) groups.set(note.group, []);
    groups.get(note.group)!.push(note);
  }
  return groups;
}

export function relatedNotes(note: KnowledgeNote, notes: readonly KnowledgeNote[]) {
  const ids = new Set(relatedStages.flatMap(([a, b]) =>
    a === note.id ? [b] : b === note.id ? [a] : []));
  return notes.filter(candidate => ids.has(candidate.id));
}

export function searchTerms(text: string) {
  return text.toLowerCase().match(/[\p{L}\p{N}]+(?:\.\d+)?/gu) ?? [];
}

function searchable(text: string) {
  return searchTerms(text).join(' ');
}

// Keep all words, including numerical specification references, scoped to one note.
export function searchNotes(notes: readonly KnowledgeNote[], query: string, group = '') {
  const terms = searchTerms(query);
  const scope = group ? notes.filter(note => note.group === group) : notes;
  if (!terms.length) return scope;
  const phrase = terms.join(' ');
  // 'Topic 2' means the named topic. A '2' in a textbook page or exam
  // reference elsewhere in the library should not bring that note into view.
  const numbered = phrase.match(/\btopic \d+\b/)?.[0];
  const topicName = numbered && notes.find(note => searchable(note.group).match(/\btopic \d+\b/)?.[0] === numbered)?.group;
  return scope.flatMap(note => {
    if (topicName && note.group !== topicName) return [];
    const title = searchable(note.title);
    const topic = searchable(note.group);
    const contents = searchable([note.buttonLabel, ...note.points].join(' '));
    const all = [title, topic, contents].join(' ');
    if (!terms.every(term => all.includes(term))) return [];
    const score = title === phrase ? 5 : title.startsWith(phrase) ? 4 : title.includes(phrase) ? 3
      : terms.every(term => title.includes(term)) ? 2 : topic.includes(phrase) ? 1 : 0;
    return [{ note, score }];
  }).sort((a, b) => b.score - a.score).map(result => result.note);
}

export function excerpt(note: KnowledgeNote, terms: readonly string[]) {
  for (const point of note.points) {
    const positions = terms.map(term => point.toLowerCase().indexOf(term)).filter(index => index >= 0);
    if (!positions.length) continue;
    const start = Math.max(0, Math.min(...positions) - 42);
    return (start ? '…' : '') + point.slice(start, start + 140) + (point.length > start + 140 ? '…' : '');
  }
  return '';
}

export function shortGroup(group: string) {
  return group.replace(/^Christmas Revision · /, '').replace(/^Topic 3 Revision$/, 'Topic 3');
}
