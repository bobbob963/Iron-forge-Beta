import { Coffee, LockOpen, ListChecks, Waypoints, ChartBar, CircleHelp, Compass, Timer, Maximize2, Microscope, Monitor, Palette, Pause, Sailboat, Shuffle, Target, Trophy, type LucideIcon } from 'lucide-react';

export type UpdateStop = 'break' | 'unlock' | 'balance' | 'knowledge' | 'clock' | 'topics' | 'explanations' | 'background' | 'daily' | 'super' | 'updates' | 'biology' | 'gallery' | 'effects' | 'calm';
export type Release = {
  id: string;
  date: string;
  report?: { title: string; detail: string }[];
  changes: { stop: UpdateStop; icon: LucideIcon; title: string; detail: string }[];
};

// Prepend only new highlights. Keep old entries and their YYYY-MM-DD.sequence IDs
// intact so a returning visitor sees everything added since their last visit.
export const releases: Release[] = [
  {
    id: '2026-12-15.12',
    date: '15 December 2026',
    changes: [
      {
        stop: 'break', icon: Coffee,
        title: 'A quieter break reminder',
        detail: 'A small, still reminder replaces the shaking alarm and flashing background. Start a break or choose Keep revising to carry on with the same question. Your timer settings stay the same.',
      },
    ],
  },
  {
    id: '2026-12-15.11',
    date: '15 December 2026',
    changes: [
      {
        stop: 'unlock', icon: LockOpen,
        title: 'Spot your newly unlocked stage',
        detail: 'When 100% unlocks a stage, look for the highlighted row and New badge. Open it straight from your results, or come back to Stages later. The badge stays until you open that stage.',
      },
    ],
  },
  {
    id: '2026-12-15.10',
    date: '15 December 2026',
    changes: [
      {
        stop: 'balance', icon: ListChecks,
        title: 'Subject Revision Balance at a glance',
        detail: 'Open Home to compare all your subjects without scrolling. Each card shows time revised, stages unlocked and your latest recall score. Choose a subject or use Work on next for a suggestion.',
      },
    ],
  },
  {
    id: '2026-12-15.9',
    date: '15 December 2026',
    changes: [
      {
        stop: 'knowledge', icon: Waypoints,
        title: 'Search General knowledge',
        detail: 'In General, search the notes for your subject and year by title, keyword or specification reference. Hover over a dot to see connections, open it to read the note, or choose List to browse by topic. Year 10 stage notes are now searchable too.',
      },
    ],
  },
  {
    id: '2026-12-15.8',
    date: '15 December 2026',
    changes: [
      {
        stop: 'clock', icon: Timer,
        title: 'Revision clock pauses automatically',
        detail: 'The clock runs during unmarked Stages, Daily Tests and Super Tests. It pauses on General, in the Stages list, after marking, when you switch away and after a minute without input. Answer, scroll through the questions or choose Resume to continue. Stats and break reminders use the same active time.',
      },
    ],
  },
  {
    id: '2026-12-15.7',
    date: '15 December 2026',
    changes: [
      {
        stop: 'topics', icon: ChartBar,
        title: 'Compare your topics',
        detail: 'Open General → Stats to see your accuracy by topic. The lowest scores come first. Choose Strongest first to reverse the order, or open a topic to compare individual stages. Each bar shows how many questions you got right out of those you answered.',
      },
    ],
  },
  {
    id: '2026-12-15.6',
    date: '15 December 2026',
    changes: [
      {
        stop: 'explanations', icon: CircleHelp,
        title: 'Why was my answer wrong?',
        detail: 'After marking, hover over the ? beside a wrong answer to see the answer and the reasoning. Click to keep it open or press Esc to close it. There are 648 explanations across Stages, Daily and Super Test, including worked calculations.',
      },
    ],
  },
  {
    id: '2026-12-15.5',
    date: '15 December 2026',
    changes: [
      {
        stop: 'background', icon: Maximize2,
        title: 'Full-screen backgrounds',
        detail: 'Choose an illustrated theme, then turn on Full-screen background beside Calm mode. Your browser remembers the setting for each theme. Choose View artwork to see the whole scene on its own. Default Forge keeps its classic look.',
      },
    ],
  },
  {
    id: '2026-12-15.4',
    date: '15 December 2026',
    changes: [
      {
        stop: 'daily', icon: Shuffle,
        title: 'Daily works across years',
        detail: 'Open Daily from the control bar, Home or Stages. If your subject has no questions for this year, choose an available test. Each new test shuffles the questions, even after a reload.',
      },
    ],
    report: [
      {
        title: 'Daily Tests',
        detail: 'All ten Year 10 EOYs subjects and Year 11 Biology have 10-question tests. For other Year 11 subjects, switch to the same subject in Year 10 or choose Year 11 Biology if it’s on your list. Cancel keeps your selection. Marking records your score for the test you chose. Reset gives you a new mix.',
      },
      {
        title: 'Biology Christmas Revision',
        detail: 'Year 11 → Bio → Stages has two Recommended groups. Topic 1 has 12 stages and Topic 2 has five. Start either one. Together they cover 84 checklist points with book references, 34 multiple-choice questions and 17 written questions. Open Stage notes after marking.',
      },
      {
        title: 'Holiday revision',
        detail: 'General includes reminders to try the Biology practice paper, mark it, check weak areas and revisit Topics 3, 4 and 5. You’ll also find a OneNote reminder for Biology, Chemistry, English, History, Maths, PE and Physics. Topics 4 and 5 are reminders only.',
      },
      {
        title: 'Super Test!!!',
        detail: 'Unlock every stage in your subject and year to see a pop-up beside Stages. Start there or dismiss it and return through Stages. The separate control bar button is gone. A perfect score gives you the option to reset those stages.',
      },
      {
        title: 'Practice based on your mistakes',
        detail: 'Questions you miss in stages, matching Daily questions and Super Tests can return with a Review label. Correct retries lower their priority. Older scores can’t identify individual mistakes. Turn on saving to keep new results between visits.',
      },
      {
        title: '52 new exam-style questions',
        detail: 'There are four for each Year 10 subject and 12 across Year 11 Biology Topics 1–3. A Year 11 Biology Super Test normally includes seven exam-style questions out of 25. Your paper stays the same while you work. Retry builds another mix.',
      },
      {
        title: 'Themes and effects',
        detail: 'Filter the 11 illustrated themes, preview locked designs and see your unlock progress. Unlock Cherry Blossom and Ocean for custom colours. Calm mode pauses motion. Default keeps its black and orange, Cyber has a simpler skyline and Ocean’s boat sails above the fish.',
      },
      {
        title: 'Japan and Gold',
        detail: 'In Japan, hold your pointer in the car’s path for five seconds to make it jump. In Gold, move towards the thief to make it dodge.',
      },
      {
        title: 'Update notes and tours',
        detail: 'What’s new groups missed updates on your next visit. Show me highlights the changes on screen. Use Back, Next or Esc without changing your scores or tutorial progress. Settings → What’s new reopens the full history and tour.',
      },
    ],
  },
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
