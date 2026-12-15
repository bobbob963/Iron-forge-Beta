import { useId, useLayoutEffect, useRef } from 'react';
import { Coffee, SlidersHorizontal } from 'lucide-react';
import BreakCountdown from './BreakCountdown';
import './breakReminder.css';

type Durations = { workMinutes: number; breakMinutes: number };
type BreakProps = Durations & {
  endsAt: number;
  onStart: () => void;
  onResume: () => void;
  onSettings: () => void;
};

function BreakCard({ workMinutes, breakMinutes, titleId, controls }: Durations & {
  titleId: string;
  controls?: BreakProps;
}) {
  const endsAt = controls?.endsAt ?? 0;
  return (
    <div className="break-card">
      <header>
        <span><Coffee aria-hidden="true" size={18} /> {controls ? 'Revision paused' : 'Example'}</span>
        <button type="button" disabled={!controls} onClick={controls?.onSettings}>
          <SlidersHorizontal aria-hidden="true" size={14} /> Timer settings
        </button>
      </header>
      {endsAt === 0 ? (
        <>
          <h2 id={titleId}>Time for a break</h2>
          <p>You’ve revised for {workMinutes} {workMinutes === 1 ? 'minute' : 'minutes'}. Take a {breakMinutes}‑minute break or keep going.</p>
        </>
      ) : <BreakCountdown endsAt={endsAt} titleId={titleId} />}
      <footer>
        <button type="button" disabled={!controls} onClick={endsAt ? controls?.onResume : controls?.onStart}>
          {endsAt ? 'Resume revision' : 'Start break'}
        </button>
        {!endsAt && <button type="button" disabled={!controls} onClick={controls?.onResume}>Keep revising</button>}
      </footer>
    </div>
  );
}

export function BreakPreview(props: Durations) {
  const titleId = useId();
  return (
    <section data-update="break-preview" aria-labelledby={titleId} className="break-surface mx-auto mt-6">
      <BreakCard {...props} titleId={titleId} />
    </section>
  );
}

export default function BreakReminder(props: BreakProps) {
  const titleId = useId();
  const ref = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    // A key held down while answering should not activate a break control.
    dialog.focus({ preventScroll: true });
    return () => dialog.close();
  }, []);

  return (
    <dialog className="break-surface" ref={ref} aria-labelledby={titleId}
      onCancel={event => { event.preventDefault(); props.onResume(); }}>
      <BreakCard titleId={titleId} workMinutes={props.workMinutes} breakMinutes={props.breakMinutes} controls={props} />
    </dialog>
  );
}
