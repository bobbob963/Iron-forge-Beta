export type StageProgress = {
  unlocked: Record<string, boolean>;
  // Newest first. Multiple topics can have unopened stages at the same time.
  newStageIds: string[];
};

export function restoreStages(starters: Record<string, boolean>, saved?: Partial<StageProgress> | null): StageProgress {
  const unlocked = { ...starters, ...saved?.unlocked };
  const pending = Array.isArray(saved?.newStageIds) ? saved.newStageIds : [];
  const newStageIds = [...new Set(pending.filter(id =>
    typeof id === 'string' && unlocked[id] === true && !starters[id]
  ))];
  return { unlocked, newStageIds };
}

export function awardNextStage(progress: StageProgress, score: number, nextId?: string): StageProgress {
  if (score !== 100 || !nextId || progress.unlocked[nextId]) return progress;
  return {
    unlocked: { ...progress.unlocked, [nextId]: true },
    newStageIds: [nextId, ...progress.newStageIds],
  };
}

export function openStage(progress: StageProgress, id: string): StageProgress {
  if (!progress.newStageIds.includes(id)) return progress;
  return { ...progress, newStageIds: progress.newStageIds.filter(stageId => stageId !== id) };
}

export function resetStages(progress: StageProgress, stages: { id: string }[], starters: Record<string, boolean>): StageProgress {
  const unlocked = { ...progress.unlocked };
  const ids = new Set(stages.map(stage => stage.id));
  for (const id of ids) {
    if (starters[id] || id === stages[0]?.id) unlocked[id] = true;
    else delete unlocked[id];
  }
  return { unlocked, newStageIds: progress.newStageIds.filter(id => !ids.has(id)) };
}
