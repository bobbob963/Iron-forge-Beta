import { useLayoutEffect, useRef } from 'react';
import { ArrowRight, Shuffle } from 'lucide-react';
import type { DailyChoice } from './dailyChoices';

type Props = {
  subject: string;
  year: string;
  choices: DailyChoice[];
  onStart: (choice: DailyChoice) => void;
  onCancel: () => void;
  preview?: boolean;
};

export default function DailyChooser({ subject, year, choices, onStart, onCancel, preview }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  const content = <>
    <div className="flex items-center gap-3">
      <span className="rounded-xl bg-orange-400/10 p-2 text-orange-300"><Shuffle aria-hidden="true" size={22} /></span>
      <h2 id="daily-title" className="text-2xl font-black text-white">Choose a Daily Test</h2>
    </div>
    <p id="daily-info" className="mt-4 text-sm leading-6 text-zinc-300">
      {subject} has no {year} questions yet. {choices.length
        ? 'Choose a test to switch and start. Your score will count towards the subject and year shown.'
        : 'Choose another subject or year in the control bar to find a test.'}
    </p>
    <div className="mt-5 grid gap-3">
      {choices.map(choice => (
        <button key={choice.subjectId + choice.year} type="button" disabled={preview}
          onClick={() => onStart(choice)}
          className="flex items-center justify-between gap-4 rounded-2xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-left transition enabled:hover:border-orange-400 enabled:hover:bg-orange-400/10 focus-visible:outline-2 focus-visible:outline-orange-300">
          <span>
            <span className="block text-base font-bold text-white">{choice.title} · {choice.year}</span>
            <span className="mt-1 block text-sm font-semibold text-orange-300">
              Switch to {choice.year === year ? choice.title : choice.year}
            </span>
          </span>
          <ArrowRight aria-hidden="true" className="shrink-0 text-orange-300" size={20} />
        </button>
      ))}
    </div>
    <button type="button" disabled={preview} onClick={onCancel}
      className="mt-5 block w-full rounded-xl py-2 text-sm font-bold text-zinc-300 enabled:hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-orange-300">
      Cancel
    </button>
  </>;
  const panel = 'mx-auto w-full max-w-md rounded-3xl border border-zinc-700 bg-zinc-950 p-6 text-zinc-100 shadow-2xl';
  if (preview) return <section className={panel} data-update="daily-preview">{content}</section>;
  return <dialog ref={ref} aria-labelledby="daily-title" aria-describedby="daily-info"
    onCancel={event => { event.preventDefault(); onCancel(); }}
    className={panel + ' forge-scroll-panel fixed inset-0 my-auto max-w-[min(28rem,94vw)] backdrop:bg-black/75 backdrop:backdrop-blur-sm'}>
    {content}
  </dialog>;
}
