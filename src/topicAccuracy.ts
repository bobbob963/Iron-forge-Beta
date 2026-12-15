import type { RecallPoint } from './revisionResults';

export type TopicStage = { id: string; title: string; topicGroup: string };
export type Score = { title: string; correct: number; attempted: number };
export type TopicScore = Score & { stages: Score[] };

export function accuracy(score: Score) {
  return score.attempted ? score.correct / score.attempted : null;
}

// The history is already scoped to the selected subject and year. Count answers
// rather than averaging test percentages, since a single test can span topics.
export function topicScores(stages: readonly TopicStage[], history: readonly RecallPoint[]) {
  const topics = new Map<string, TopicScore>();
  const byId = new Map<string, { stage: Score; topic: TopicScore }>();
  for (const { id, title, topicGroup } of stages) {
    let topic = topics.get(topicGroup);
    if (!topic) {
      topic = { title: topicGroup, correct: 0, attempted: 0, stages: [] };
      topics.set(topicGroup, topic);
    }
    const stage = { title, correct: 0, attempted: 0 };
    topic.stages.push(stage);
    byId.set(id, { stage, topic });
  }

  for (const point of history) {
    if (!Array.isArray(point.questions)) continue;
    for (const result of point.questions) {
      if (typeof result?.key !== 'string' || typeof result.correct !== 'boolean') continue;
      // reviewKey keeps the original stage ID even in a shuffled or reworded test.
      const separator = result.key.indexOf(':');
      if (separator <= 0 || separator === result.key.length - 1) continue;
      const match = byId.get(result.key.slice(0, separator));
      if (!match) continue;
      for (const score of [match.stage, match.topic]) {
        score.attempted++;
        if (result.correct) score.correct++;
      }
    }
  }
  return [...topics.values()];
}

export function rankScores<T extends Score>(scores: readonly T[], strongestFirst: boolean) {
  return [...scores].sort((a, b) => {
    const left = accuracy(a), right = accuracy(b);
    // Unattempted topics always follow scored ones. Ties keep syllabus order.
    if (left === null || right === null) return Number(left === null) - Number(right === null);
    return strongestFirst ? right - left : left - right;
  });
}
