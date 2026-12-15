import { useEffect, useState } from 'react';
import { formatClock } from './revisionClock';

export default function BreakCountdown({ endsAt, titleId }: { endsAt: number; titleId: string }) {
  const remaining = () => Math.max(0, Math.ceil((endsAt - Date.now()) / 1000));
  const [left, setLeft] = useState(remaining);
  useEffect(() => {
    function refresh() {
      const value = Math.max(0, Math.ceil((endsAt - Date.now()) / 1000));
      setLeft(value);
      if (value === 0) window.clearInterval(interval);
    }
    const interval = window.setInterval(refresh, 250);
    refresh();
    document.addEventListener('visibilitychange', refresh);
    return () => {
      window.clearInterval(interval);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, [endsAt]);
  return left ? (
    <>
      <h2 id={titleId}>Break remaining</h2>
      <p role="timer" aria-labelledby={titleId}>{formatClock(left)}</p>
    </>
  ) : (
    <>
      <h2 id={titleId} role="status">Break complete</h2>
      <p>Resume when you’re ready.</p>
    </>
  );
}
