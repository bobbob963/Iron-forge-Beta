import { Microscope, Palette, Pause, SlidersHorizontal } from 'lucide-react';

// For each release give this entry a new stable ID and replace the date and changes.
// Rebuilding the same release should never interrupt revision with another notice.
export const releaseNotes = {
  id: '2026-12-15.1',
  date: '15 December 2026',
  changes: [
    {
      icon: Microscope,
      title: 'Biology Christmas Revision',
      detail: 'Find Recommended Topics 1 and 2 under Year 11 → Bio → Stages.',
    },
    {
      icon: Palette,
      title: 'Illustrated theme gallery',
      detail: 'Filter all 11 themes and preview locked designs.',
    },
    {
      icon: SlidersHorizontal,
      title: 'Custom colours',
      detail: 'Unlock Cherry Blossom and Ocean Forge to customise buttons and panels.',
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
