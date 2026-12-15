import { useLayoutEffect, useRef } from 'react';
import { Route, X } from 'lucide-react';
import { getUpdateStops, rememberRelease, type Release, type UpdateStop } from './releaseNotes';
import './releaseDialog.css';

type ReleaseDialogProps = {
  entries: Release[];
  onDismiss: () => void;
  onShowMe: (stops: UpdateStop[]) => void;
};

export default function ReleaseDialog({ entries, onDismiss, onShowMe }: ReleaseDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const dialog = dialogRef.current!;
    dialog.showModal();
    rememberRelease();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="release-title"
      className="release-dialog"
      onCancel={event => { event.preventDefault(); onDismiss(); }}
    >
      <header>
        <div className="release-sky" aria-hidden="true">
          <div className="release-moon" />
          <div className="release-peaks" />
          <div className="release-pines" />
        </div>
        <p>Ironforge Revision</p>
        <h2 id="release-title">What’s new</h2>
        <button type="button" aria-label="Close update" className="release-close" onClick={onDismiss}>
          <X size={18} aria-hidden="true" />
        </button>
      </header>
      <div className="release-history" role="region" aria-label="Update history" tabIndex={0}>
        {entries.map(({ id, date, changes, report }, index) => (
          <section key={id} aria-labelledby={'release-' + id}>
            <h3 id={'release-' + id}>
              <span>Update {id.split('.')[1]}</span>
              <time dateTime={id.slice(0, 10)}>{date}</time>
              {index === 0 && entries.length > 1 && <strong>Latest of {entries.length}</strong>}
            </h3>
            <ul>
              {changes.map(({ icon: Icon, title, detail }) => (
                <li key={title}>
                  <Icon size={21} aria-hidden="true" />
                  <div>
                    <h4>{title}</h4>
                    <p>{detail}</p>
                  </div>
                </li>
              ))}
            </ul>
            {report && (
              <details className="release-report">
                <summary>Full report · {date}</summary>
                <dl>
                  {report.map(item => (
                    <div key={item.title}>
                      <dt>{item.title}</dt>
                      <dd>{item.detail}</dd>
                    </div>
                  ))}
                </dl>
              </details>
            )}
          </section>
        ))}
      </div>
      <footer>
        <span>Replay in Settings → What’s new</span>
        <button type="button" className="release-tour" onClick={() => onShowMe(getUpdateStops(entries))}>
          <Route size={18} aria-hidden="true" /> Show me
        </button>
        <button type="button" className="release-confirm" onClick={onDismiss}>Got it</button>
      </footer>
    </dialog>
  );
}
