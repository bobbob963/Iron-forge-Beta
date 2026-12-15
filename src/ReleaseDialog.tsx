import { useLayoutEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { releaseNotes, rememberRelease } from './releaseNotes';
import './releaseDialog.css';

export default function ReleaseDialog({ onDismiss }: { onDismiss: () => void }) {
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
        <p>{releaseNotes.date}</p>
        <h2 id="release-title">What’s new</h2>
        <button type="button" aria-label="Close update" className="release-close" onClick={onDismiss}>
          <X size={18} aria-hidden="true" />
        </button>
      </header>
      <ul>
        {releaseNotes.changes.map(({ icon: Icon, title, detail }) => (
          <li key={title}>
            <Icon size={21} aria-hidden="true" />
            <div>
              <h3>{title}</h3>
              <p>{detail}</p>
            </div>
          </li>
        ))}
      </ul>
      <footer>
        <span>Settings → What’s new</span>
        <button type="button" className="release-confirm" onClick={onDismiss}>Got it</button>
      </footer>
    </dialog>
  );
}
