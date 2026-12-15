import { useState, type CSSProperties } from 'react';

type Role = 'primary' | 'secondary';
export type Colours = Partial<Record<Role, string>>;
type SavedPalettes = Record<string, Colours>;
const storageKey = 'ironForgeThemePalettesV1';
const hexColour = /^#[0-9a-f]{6}$/i;

function readPalettes(): SavedPalettes {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '{}');
    const result: SavedPalettes = {};
    for (const [id, fields] of Object.entries(saved)) {
      if (!/^[a-z]+$/.test(id) || !fields || typeof fields !== 'object') continue;
      const colours: Colours = {};
      for (const role of ['primary', 'secondary'] as const) {
        const value = (fields as Colours)[role];
        if (typeof value === 'string' && hexColour.test(value)) colours[role] = value.toUpperCase();
      }
      if (Object.keys(colours).length) result[id] = colours;
    }
    return result;
  } catch { return {}; }
}

export function useThemePalettes() {
  const [palettes, setPalettes] = useState<SavedPalettes>(readPalettes);
  function save(themeId: string, colours: Colours) {
    const next = { ...palettes };
    if (Object.keys(colours).length) next[themeId] = colours;
    else delete next[themeId];
    setPalettes(next);
    try { localStorage.setItem(storageKey, JSON.stringify(next)); } catch { /* Session colours still apply. */ }
  }
  return { palettes, save };
}

// Pick the higher-contrast text colour for the exact background chosen.
export function ink(hex: string) {
  const [r, g, b] = [1, 3, 5].map(i => {
    const channel = parseInt(hex.slice(i, i + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return r * 0.2126 + g * 0.7152 + b * 0.0722 > 0.179 ? '#000000' : '#FFFFFF';
}

export function paletteStyle(colours: Colours): CSSProperties {
  const style: Record<string, string> = {};
  for (const role of ['primary', 'secondary'] as const) {
    const value = colours[role];
    if (value) {
      style['--custom-' + role] = value;
      style['--custom-' + role + '-ink'] = ink(value);
    }
  }
  return style as CSSProperties;
}
