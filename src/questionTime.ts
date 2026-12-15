export const idleSeconds = 60;

type PaperState = {
  blocked: boolean;
  stage: string | null;
  daily: number | null;
  superTest: boolean;
};

// A distinct key starts a fresh reading allowance when a paper changes. A Daily
// run key can be zero. Only the current view's submission state matters.
export function activePaper(view: string, paper: PaperState): string | null {
  if (paper.blocked) return null;
  if (view === 'topic' && paper.stage) return 'stage/' + paper.stage;
  if (view === 'daily' && paper.daily !== null) return 'daily/' + paper.daily;
  if (view === 'superTest' && paper.superTest) return 'superTest';
  return null;
}

export type ClockStatus = 'running' | 'idle' | 'paused';
export type ClockEvent = 'focus' | 'pause' | 'activity' | 'tick';

// All timestamps use the same monotonic clock. Settle an expired window before
// starting a new one, even if a suspended tab missed every scheduled tick.
export function createQuestionTimer() {
  let start = 0;
  let deadline = 0;
  let status: ClockStatus = 'paused';
  return (event: ClockEvent, now: number) => {
    const from = start;
    let elapsed = 0;
    if (status === 'running' && (event !== 'activity' || now >= deadline)) {
      const end = Math.min(now, deadline);
      elapsed = Math.max(0, end - start);
      start = end;
      if (now >= deadline) status = 'idle';
    }
    if (event === 'pause' && status === 'running') status = 'paused';
    if (event === 'activity' || (event === 'focus' && status === 'paused')) {
      if (status !== 'running') start = now;
      deadline = now + idleSeconds * 1000;
      status = 'running';
    }
    return { status, elapsed, from };
  };
}
