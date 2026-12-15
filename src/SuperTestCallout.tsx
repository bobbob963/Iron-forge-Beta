import { useLayoutEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight, Trophy, X } from 'lucide-react';
import './superTestCallout.css';

type Props = {
  subject: string;
  onStart: () => void;
  onDismiss: () => void;
  preview?: boolean;
};

const stagesSelector = '.taskbar-solid [data-tour="stages"]';

export default function SuperTestCallout({ subject, onStart, onDismiss, preview = false }: Props) {
  const panel = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const card = panel.current;
    const stages = document.querySelector<HTMLElement>(stagesSelector);
    const strip = stages?.parentElement;
    const taskbar = stages?.closest('.taskbar-solid');
    if (!card || !stages || !strip || !taskbar) return;

    // The tour needs a visible example. An actual notification never moves the taskbar.
    if (preview) stages.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' });

    const position = () => {
      const anchor = stages.getBoundingClientRect();
      const clip = strip.getBoundingClientRect();
      const screen = document.documentElement.clientWidth;
      const top = taskbar.getBoundingClientRect().bottom + 9;
      const visible = anchor.width > 0 && anchor.height > 0 &&
        anchor.left >= Math.max(0, clip.left) && anchor.right <= Math.min(screen, clip.right) &&
        anchor.top >= Math.max(0, clip.top) && anchor.bottom <= clip.bottom &&
        top + card.offsetHeight <= window.innerHeight;
      card.toggleAttribute('data-visible', visible);
      if (!visible) return;
      const middle = anchor.left + anchor.width / 2;
      const left = Math.max(12, Math.min(middle - card.offsetWidth / 2, screen - card.offsetWidth - 12));
      card.style.left = left + 'px';
      card.style.top = top + 'px';
      card.style.setProperty('--tip', middle - left + 'px');
    };
    position();
    const resize = new ResizeObserver(position);
    // Other navigation buttons can change width when the subject or year changes.
    for (const element of [card, taskbar, strip, ...Array.from(strip.children)]) resize.observe(element);
    window.addEventListener('resize', position);
    window.addEventListener('scroll', position, true);
    return () => {
      resize.disconnect();
      window.removeEventListener('resize', position);
      window.removeEventListener('scroll', position, true);
    };
  }, [preview]);

  function dismiss() {
    if (panel.current?.contains(document.activeElement)) {
      document.querySelector<HTMLElement>(stagesSelector)?.focus({ preventScroll: true });
    }
    onDismiss();
  }

  useLayoutEffect(() => {
    if (preview) return;
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !event.defaultPrevented && panel.current?.hasAttribute('data-visible')) dismiss();
    };
    window.addEventListener('keydown', escape);
    return () => window.removeEventListener('keydown', escape);
  });

  const action = <>
    <span className="super-callout-trophy"><Trophy size={21} aria-hidden="true" /></span>
    <span className="super-callout-copy">
      <strong>Super Test!!!</strong>
      <span>Start {subject} <ArrowRight size={14} aria-hidden="true" /></span>
    </span>
  </>;
  const close = <X size={16} aria-hidden="true" />;
  return createPortal(
    <aside ref={panel} className="super-callout" data-update="super-callout"
      aria-label={preview ? 'Super Test example' : 'Super Test ready'} aria-live={preview ? 'off' : 'polite'}>
      {preview ? <>
        <span className="super-callout-action">{action}</span>
        <span className="super-callout-close">{close}</span>
      </> : <>
        <button type="button" className="super-callout-action" aria-label={`Start ${subject} Super Test`} onClick={onStart}>{action}</button>
        <button type="button" className="super-callout-close" aria-label="Dismiss Super Test reminder" onClick={dismiss}>{close}</button>
      </>}
    </aside>,
    document.body
  );
}
