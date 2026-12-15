import { useState } from 'react';

const key = 'ironForgeFullBackgroundsV1';

function readBackgrounds(): Set<string> {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(key) ?? '[]');
    if (Array.isArray(saved)) return new Set(saved.filter(id => typeof id === 'string'));
  } catch { /* The browser may block storage or contain an older value. */ }
  return new Set();
}

export function useFullBackgrounds() {
  const [enabled, setEnabled] = useState(readBackgrounds);
  function setFull(id: string, value: boolean) {
    const next = new Set(enabled);
    if (value) next.add(id);
    else next.delete(id);
    setEnabled(next);
    try { localStorage.setItem(key, JSON.stringify([...next])); }
    catch { /* The choice still applies for this visit. */ }
  }
  return { isFull: (id: string) => enabled.has(id), setFull };
}
