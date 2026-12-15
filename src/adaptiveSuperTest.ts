import type { RecallPoint } from './revisionResults.ts';

export type Question = {
  q: string;
  answer: string;
  options?: readonly string[];
  type?: string;
  marks?: RegExp[];
  rejects?: RegExp;
  reviewKey?: string;
};
type Stage = { id: string; title: string; questions: readonly Question[] };
export type SuperQuestion = Question & {
  stageId: string;
  topicTitle: string;
  reviewKey: string;
  isReview: boolean;
  examStyle: boolean;
};

// Keep the identity independent of option order and of the question's position in a test.
// The containing recall history already separates subjects and years.
export function reviewKey(stageId: string, question: Question) {
  if (question.reviewKey) return question.reviewKey;
  let hash = 2166136261;
  const text = question.q.trim().toLowerCase().replace(/\s+/g, ' ');
  for (let i = 0; i < text.length; i++) hash = Math.imul(hash ^ text.charCodeAt(i), 16777619);
  return stageId + ':' + (hash >>> 0).toString(36);
}

export function questionResults(
  questions: readonly Question[], answers: Record<number, string | undefined>,
  mark: (question: Question, response: string) => boolean, stageId?: string
) {
  return questions.flatMap((question, index) => {
    const response = answers[index];
    if (!response?.trim() || (!stageId && !question.reviewKey)) return [];
    return [{ key: reviewKey(stageId ?? '', question), correct: mark(question, response) }];
  });
}

export function reviewWeights(history: readonly RecallPoint[]) {
  const weights = new Map<string, number>();
  for (const point of history) {
    if (!Array.isArray(point.questions)) continue;
    for (const result of point.questions) {
      if (typeof result?.key !== 'string' || typeof result.correct !== 'boolean') continue;
      const weight = weights.get(result.key) ?? 0;
      // One successful stage retry still leaves a useful review target.
      const next = result.correct ? Math.floor(weight / 2) : Math.min(16, weight + 4);
      if (next) weights.set(result.key, next);
      else weights.delete(result.key);
    }
  }
  return weights;
}

export function superTestSize(stages: readonly Stage[], biology: boolean) {
  return biology ? stages.length : Math.min(12, stages.reduce((n, stage) => n + stage.questions.length, 0));
}

type TestOptions = {
  stages: readonly Stage[];
  history: readonly RecallPoint[];
  exams: Record<string, readonly Question[]>;
  biologyFinals?: Record<string, Question>;
  random?: () => number;
};

export function buildSuperTest({ stages, history, exams, biologyFinals, random = Math.random }: TestOptions) {
  const count = superTestSize(stages, !!biologyFinals);
  if (!count) return [];
  const weights = reviewWeights(history);
  const pool = stages.flatMap(stage => {
    const make = (q: Question, examStyle = false, final = false) => {
      const key = reviewKey(stage.id, q);
      const weight = weights.get(key) ?? 0;
      // Exact repeats keep the original answer choices. Unseen standalone recall
      // questions still use the written final format.
      const needsOptions = q.options?.length && q.type !== 'written' &&
        (weight > 0 || /\b(?:which (?:of |one |statement|pair|option|sentence|example)|following|below|these)\b/i.test(q.q));
      return {
        ...q, stageId: stage.id, topicTitle: stage.title, reviewKey: key,
        examStyle, final, weight, isReview: weight > 0,
        type: needsOptions ? 'multiple-choice' : 'written',
      };
    };
    const final = biologyFinals?.[stage.id];
    return [
      ...(exams[stage.id] ?? []).map(q => make(q, true)),
      ...(final ? [make(final, false, true)] : []),
      ...stage.questions.map(q => make(q)),
    ];
  });
  const unique = [...new Map(pool.map(q => [q.reviewKey, q] as const).reverse()).values()];
  const result: SuperQuestion[] = [];
  const seen = new Set<string>();
  const stagesUsed = new Set<string>();
  const prompt = (q: Question) => q.q.trim().toLowerCase().replace(/\s+/g, ' ');
  function take(candidates: typeof unique, amount: number, byMistake = false) {
    // A weighted draw without replacement. Prefer coverage before a second
    // question from one stage, and never ask the same prompt twice.
    const ranked = candidates.map(q => ({
      q, rank: -Math.log(1 - random()) / (byMistake ? Math.max(1, q.weight) : 1),
    })).sort((a, b) => a.rank - b.rank);
    for (const preferNewStage of [true, false]) {
      for (const { q } of ranked) {
        if (amount <= 0 || result.length >= count) return;
        if (seen.has(prompt(q)) || (preferNewStage && stagesUsed.has(q.stageId))) continue;
        seen.add(prompt(q));
        stagesUsed.add(q.stageId);
        result.push(q);
        amount--;
      }
    }
  }
  const examPool = unique.filter(q => q.examStyle);
  const examCount = Math.min(examPool.length, Math.ceil(count / 4));
  take(unique.filter(q => q.isReview), Math.min(count - examCount, Math.ceil(count * .4)), true);
  take(examPool, examCount - result.filter(q => q.examStyle).length);
  if (biologyFinals) take(unique.filter(q => q.final && !stagesUsed.has(q.stageId)), count);
  take(unique.filter(q => !q.examStyle), count);
  take(unique, count);
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
