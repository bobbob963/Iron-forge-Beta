import { useId, useLayoutEffect, useRef, useState } from 'react';
import { BookOpen } from 'lucide-react';
import { reviewKey, type Question } from './adaptiveSuperTest';
import { questionExplanations } from './questionExplanations';
import './questionHelp.css';

type NoteProps = { topic: string; answer: string; explanation: string };

function ExplanationNote({ topic, answer, explanation }: NoteProps) {
  return (
    <div className="question-note">
      <div className="flex items-center gap-2 text-xs font-bold text-orange-300">
        <BookOpen aria-hidden="true" size={16} className="shrink-0" />
        {topic}
      </div>
      <p className="mt-2 font-extrabold text-white">{answer}</p>
      <p className="mt-1 text-sm leading-relaxed text-zinc-200">{explanation}</p>
    </div>
  );
}

export function QuestionHelp({ number, ...note }: NoteProps & { number: number }) {
  const id = useId();
  const anchor = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<'hover' | 'focus' | 'pinned' | null>(null);
  const open = mode !== null;

  useLayoutEffect(() => {
    const root = anchor.current, tip = panel.current;
    if (!open || !root || !tip) return;
    const nav = document.querySelector('.taskbar-solid');
    function position() {
      if (!root || !tip) return;
      const box = root.getBoundingClientRect();
      const top = Math.max(0, nav?.getBoundingClientRect().bottom ?? 0);
      const above = box.top - top - 10;
      const below = innerHeight - box.bottom - 10;
      const up = above >= tip.scrollHeight || above > below;
      tip.dataset.side = up ? 'above' : 'below';
      tip.style.maxHeight = Math.max(80, up ? above : below) + 'px';
      tip.style.width = Math.min(380, box.right - 12) + 'px';
    }
    function dismiss(event: Event) {
      if (event.target instanceof Node && !root?.contains(event.target)) setMode(null);
    }
    // Moving to another question transfers the note, even when the last one was pinned.
    function switchQuestion(event: PointerEvent) {
      if (event.target instanceof Element && event.target.closest('.question-help-button')) dismiss(event);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.stopPropagation();
        setMode(null);
      }
    }
    position();
    window.addEventListener('resize', position);
    window.addEventListener('scroll', position, true);
    document.addEventListener('pointerdown', dismiss, true);
    document.addEventListener('pointerover', switchQuestion, true);
    document.addEventListener('focusin', dismiss, true);
    document.addEventListener('keydown', escape, true);
    return () => {
      window.removeEventListener('resize', position);
      window.removeEventListener('scroll', position, true);
      document.removeEventListener('pointerdown', dismiss, true);
      document.removeEventListener('pointerover', switchQuestion, true);
      document.removeEventListener('focusin', dismiss, true);
      document.removeEventListener('keydown', escape, true);
    };
  }, [open]);

  return (
    <div ref={anchor} className="question-help"
      onPointerEnter={event => { if (event.pointerType !== 'touch') setMode(current => current ?? 'hover'); }}
      onPointerLeave={() => setMode(current => current === 'hover' ? null : current)}>
      <button type="button" className="question-help-button" aria-label={'Explain question ' + number}
        aria-describedby={open ? id : undefined} aria-expanded={open}
        onFocus={event => { if (event.currentTarget.matches(':focus-visible')) setMode('focus'); }}
        onClick={() => setMode(current => current === 'pinned' ? null : 'pinned')}>
        ?
      </button>
      {open && (
        <div ref={panel} className="question-help-panel" id={id} role="tooltip">
          <ExplanationNote {...note} />
        </div>
      )}
    </div>
  );
}

export function ExplanationPreview({ stage }: { stage: { id: string; title: string; questions: readonly Question[] } }) {
  const question = stage.questions[0];
  const wrong = question.options?.find(option => option !== question.answer);
  return (
    <section data-update="explanation-preview" className="mx-auto mt-6 max-w-md rounded-3xl border border-zinc-800 bg-zinc-950 p-5">
      <p className="mb-3 text-xs font-bold uppercase tracking-widest text-orange-300">Example · Biology</p>
      <div className="flex items-start justify-between gap-3">
        <p className="font-bold text-white">{question.q}</p>
        <span className="question-help-button" aria-hidden="true">?</span>
      </div>
      <p className="my-3 text-sm text-zinc-300">Incorrect answer · {wrong}</p>
      <ExplanationNote topic={stage.title} answer={question.answer} explanation={questionExplanations[reviewKey(stage.id, question)]} />
    </section>
  );
}
