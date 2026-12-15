import { Compass, Microscope, Monitor, Palette, Pause, Sailboat, Target, Trophy, type LucideIcon } from 'lucide-react';

export type UpdateStop = 'super' | 'updates' | 'biology' | 'gallery' | 'effects' | 'calm';
export type Release = {
  id: string;
  date: string;
  changes: { stop: UpdateStop; icon: LucideIcon; title: string; detail: string }[];
};

// Prepend only new highlights. Keep old entries and their YYYY-MM-DD.sequence IDs
// intact so a returning visitor sees everything added since their last visit.
export const releases: Release[] = [
  {
    id: '2026-12-15.3',
    date: '15 December 2026',
    changes: [
      {
        stop: 'super', icon: Trophy,
        title: 'Super Test!!!',
        detail: 'Unlock every stage for a subject in your chosen year. You’ll then find Super Test beside Stages.',
      },
      {
        stop: 'super', icon: Target,
        title: 'Super Tests adapt to your mistakes',
        detail: 'From this update, questions you miss in stages can return alongside exam-style questions for that subject and year.',
      },
      {
        stop: 'updates', icon: Compass,
        title: 'Catch up on missed updates',
        detail: 'See what’s changed since your last visit in one place. Choose Show me for a guided tour.',
      },
    ],
  },
  {
    id: '2026-12-15.2',
    date: '15 December 2026',
    changes: [
      {
        stop: 'effects', icon: Sailboat,
        title: 'Ocean, Japan and Gold',
        detail: 'Watch fish swim under the sailboat, make the car jump in Japan or see Gold’s thief dodge your cursor.',
      },
      {
        stop: 'gallery', icon: Monitor,
        title: 'Cyber and Default Forge',
        detail: 'Cyber Forge has a simpler design. Default Forge brings back the original black and orange.',
      },
    ],
  },
  {
    id: '2026-12-15.1',
    date: '15 December 2026',
    changes: [
      {
        stop: 'biology', icon: Microscope,
        title: 'Biology Christmas Revision',
        detail: 'Topics 1 and 2 are marked Recommended in Year 11 → Bio → Stages.',
      },
      {
        stop: 'gallery', icon: Palette,
        title: 'Illustrated theme gallery',
        detail: 'Filter all 11 themes, preview locked designs and customise your colours once unlocked.',
      },
      {
        stop: 'calm', icon: Pause,
        title: 'Calm mode',
        detail: 'Pause moving backgrounds from Themes while you revise.',
      },
    ],
  },
];

export function getUpdateStops(entries: Release[]): UpdateStop[] {
  return [...new Set(entries.flatMap(entry => entry.changes.map(change => change.stop)))];
}

const releaseKey = 'ironForgeReleaseSeen';
const stores = ['localStorage', 'sessionStorage'] as const;
const batches = new Map<number, Release[]>([[0, []], [releases.length, releases]]);
let seenThisVisit = false;

export function getMissedReleases(): Release[] {
  let count = seenThisVisit ? 0 : releases.length;
  for (const store of stores) {
    try {
      const id = window[store].getItem(releaseKey);
      if (!id) continue;
      const index = releases.findIndex(entry => entry.id === id);
      if (index >= 0) count = Math.min(count, index);
      // A cached older build must not re-announce updates or undo a newer marker.
      else if (/^\d{4}-\d{2}-\d{2}\.\d+$/.test(id) && id.localeCompare(releases[0].id, 'en', { numeric: true }) > 0) count = 0;
    } catch { /* A browser may allow only session storage, or neither store. */ }
  }

  // Reuse the same batch between reads until the seen marker changes.
  if (!batches.has(count)) batches.set(count, releases.slice(0, count));
  return batches.get(count)!;
}

export function rememberRelease() {
  if (!getMissedReleases().length) return;
  seenThisVisit = true;
  for (const store of stores) {
    try {
      window[store].setItem(releaseKey, releases[0].id);
      return;
    } catch { /* With both stores blocked, remember the current page visit only. */ }
  }
}
