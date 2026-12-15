import { Microscope, Palette, Pause, Sailboat } from 'lucide-react';

// For each release give this entry a new stable ID and replace the date and changes.
// Rebuilding the same release should never interrupt revision with another notice.
export const releaseNotes = {
  id: '2026-12-15.2',
  date: '15 December 2026',
  changes: [
    {
      icon: Microscope,
      title: 'Biology Christmas Revision',
      detail: 'Topics 1 and 2 are marked Recommended in Year 11 → Bio → Stages.',
    },
    {
      icon: Palette,
      title: 'A new theme gallery',
      detail: 'Preview locked themes, try a simpler Cyber Forge or keep the original black and orange.',
    },
    {
      icon: Sailboat,
      title: 'Ocean, Japan and Gold',
      detail: 'Watch the boat sail above the fish, stop the car for a jump or make the thief dodge.',
    },
    {
      icon: Pause,
      title: 'Calm mode',
      detail: 'Pause moving backgrounds from Themes while you revise.',
    },
  ],
};

const releaseKey = 'ironForgeReleaseSeen';

export function hasUnseenRelease() {
  // A guest may allow tab storage even when the browser blocks local storage.
  for (const name of ['localStorage', 'sessionStorage'] as const) {
    try {
      if (window[name].getItem(releaseKey) === releaseNotes.id) return false;
    } catch { /* Other storage may still be available. */ }
  }
  return true;
}

export function rememberRelease() {
  for (const name of ['localStorage', 'sessionStorage'] as const) {
    try {
      window[name].setItem(releaseKey, releaseNotes.id);
      return;
    } catch { /* With both stores blocked, React remembers this visit. */ }
  }
}
