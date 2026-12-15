import { useEffect, useLayoutEffect, useMemo, useState } from 'react';
import { flushSync } from 'react-dom';
import { createQuestionTimer, type ClockEvent, type ClockStatus } from './questionTime';
import {
  activitySummary, addRevisionTime, mergeNewerYears, mondayStart, nextMonday, restoreActivity,
  selectYear, unassignedTime, updateYear, type SavedClock, type YearClock,
} from './revisionActivity';

const clockViews = new Set(['general', 'stages', 'topic', 'daily', 'superTest']);
export const showsRevisionClock = (view: string) => clockViews.has(view);

function seconds(value: unknown) {
  const number = Number(value);
  return Number.isFinite(number) && number > 0 ? number : 0;
}

export function timerMinutes(value: unknown, fallback: number, maximum: number) {
  return Math.min(maximum, Math.max(1, Math.round(seconds(value)) || fallback));
}

export function formatClock(value: number) {
  const whole = Math.floor(seconds(value));
  const hours = Math.floor(whole / 3600);
  const minutes = Math.floor(whole / 60) % 60;
  const remainder = String(whole % 60).padStart(2, '0');
  return hours ? `${hours}:${String(minutes).padStart(2, '0')}:${remainder}` : `${minutes}:${remainder}`;
}

function useCurrentWeek() {
  const [week, setWeek] = useState(() => mondayStart(Date.now()));
  useEffect(() => {
    let timer: number;
    function refresh() {
      window.clearTimeout(timer);
      const now = Date.now();
      setWeek(mondayStart(now));
      timer = window.setTimeout(refresh, nextMonday(now) - now);
    }
    refresh();
    document.addEventListener('visibilitychange', refresh);
    window.addEventListener('focus', refresh);
    window.addEventListener('pageshow', refresh);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', refresh);
      window.removeEventListener('focus', refresh);
      window.removeEventListener('pageshow', refresh);
    };
  }, []);
  return week;
}

export function useRevisionClock(
  saved: SavedClock | null, { paper, covered }: { paper: string | null; covered: boolean },
  subject: string, workMinutes: number, year = saved?.selectedSection ?? 'Year 10 EOYs', saveEnabled = false,
) {
  const workSeconds = workMinutes * 60;
  const [ledger, setLedger] = useState(() => restoreActivity(saved, year, workSeconds));
  const yearClock = useMemo(() => selectYear(ledger, year, workSeconds), [ledger, year, workSeconds]);
  const week = useCurrentWeek();
  const [status, setStatus] = useState<ClockStatus>('paused');
  // A temporary menu can pause a paper without giving an idle one a new minute.
  const timer = useMemo(() => paper && yearClock.breakEndsAt === null ? createQuestionTimer() : null,
    [paper, yearClock.breakEndsAt]);
  const clock = useMemo(() => ({
    revisionSeconds: yearClock.revisionSeconds,
    revisionSecondsBySubject: yearClock.revisionSecondsBySubject,
    nextBreakAtSeconds: yearClock.nextBreakAtSeconds,
    breakEndsAt: yearClock.breakEndsAt,
    revisionActivity: ledger,
  }), [ledger, yearClock]);

  useLayoutEffect(() => {
    if (!saveEnabled) return;
    function refreshFromOtherTab() {
      if (document.hidden) return;
      try {
        const latest = JSON.parse(localStorage.getItem('ironForgeProgressV1') || 'null');
        if (latest?.revisionActivity?.version !== 1) return;
        const remote = restoreActivity(latest, year, workSeconds);
        setLedger(previous => mergeNewerYears(previous, remote));
      } catch { /* Keep tracking this visit when storage is unavailable. */ }
    }
    document.addEventListener('visibilitychange', refreshFromOtherTab);
    window.addEventListener('focus', refreshFromOtherTab);
    window.addEventListener('pageshow', refreshFromOtherTab);
    return () => {
      document.removeEventListener('visibilitychange', refreshFromOtherTab);
      window.removeEventListener('focus', refreshFromOtherTab);
      window.removeEventListener('pageshow', refreshFromOtherTab);
    };
  }, [saveEnabled, year, workSeconds]);

  useLayoutEffect(() => {
    if (!timer || covered) return;
    const measure = timer;
    let interval: number | undefined;
    function update(event: ClockEvent) {
      const now = Math.round(performance.now());
      const { status, elapsed, from } = measure(event, now);
      if (elapsed > 0) {
        const startAt = Date.now() - (now - from);
        setLedger(previous => addRevisionTime(previous, year, subject, workSeconds, startAt, elapsed));
      }
      setStatus(status);
      if (status === 'running' && interval === undefined) {
        interval = window.setInterval(() => update('tick'), 1000);
      } else if (status !== 'running' && interval !== undefined) {
        window.clearInterval(interval);
        interval = undefined;
      }
    }
    function pause() {
      // Save the last fraction of active time before a background page freezes.
      flushSync(() => update('pause'));
    }
    function sync() {
      if (document.hidden || !document.hasFocus()) pause();
      else update('focus');
    }
    function interact(event: Event) {
      if (document.hidden || !document.hasFocus()) return;
      const target = event.target;
      const onQuestion = target instanceof Element && target.closest('[data-question-work]');
      const reading = target === document.body && event instanceof KeyboardEvent &&
        ['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '].includes(event.key);
      const resume = event.type === 'click' && target instanceof Element && target.closest('[data-clock-resume]');
      if (onQuestion || reading || resume) update('activity');
    }
    const inputs = ['pointerdown', 'click', 'input', 'keydown', 'wheel', 'touchmove'];
    if (!document.hidden && document.hasFocus()) update('focus');
    document.addEventListener('visibilitychange', sync);
    window.addEventListener('blur', pause);
    window.addEventListener('focus', sync);
    window.addEventListener('pagehide', pause);
    window.addEventListener('pageshow', sync);
    for (const name of inputs) document.addEventListener(name, interact, { capture: true, passive: true });
    return () => {
      document.removeEventListener('visibilitychange', sync);
      window.removeEventListener('blur', pause);
      window.removeEventListener('focus', sync);
      window.removeEventListener('pagehide', pause);
      window.removeEventListener('pageshow', sync);
      for (const name of inputs) document.removeEventListener(name, interact, true);
      update('pause');
    };
  }, [timer, covered, subject, year, workSeconds]);

  function changeYearClock(update: (record: YearClock) => YearClock) {
    setLedger(previous => updateYear(previous, year, update(selectYear(previous, year, workSeconds))));
  }
  function restartWorkBlock(minutes = workMinutes) {
    changeYearClock(previous => ({ ...previous, workSeconds: minutes * 60, breakEndsAt: null, nextBreakAtSeconds: previous.revisionSeconds + minutes * 60 }));
  }
  function startBreak(minutes: number) {
    const end = Date.now() + minutes * 60000;
    changeYearClock(previous => ({ ...previous, breakEndsAt: end }));
  }
  function resetClock() {
    changeYearClock(previous => ({ ...previous, revisionSeconds: 0, nextBreakAtSeconds: workSeconds, breakEndsAt: null }));
  }
  return {
    clock, startBreak, restartWorkBlock, resetClock,
    clockStatus: timer && !covered ? status : 'paused',
    yearActivity: activitySummary(yearClock, week),
    subjectActivity: activitySummary(yearClock, week, subject),
    legacySeconds: unassignedTime(ledger),
  };
}
