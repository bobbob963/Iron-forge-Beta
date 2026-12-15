import { useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import { Crosshair, Minus, Plus } from 'lucide-react';
import type { KnowledgeNote } from './knowledge';
import { layoutKnowledge } from './knowledgeLayout';

type Props = {
  subject: string; notes: readonly KnowledgeNote[]; groups: string[];
  selected?: string; onNote: (id: string) => void; onGroup: (group: string) => void;
};
const initial = { zoom: 1, x: 0, y: 0 };
const clamp = (v: number, bound: number) => Math.max(-bound, Math.min(bound, v));

export default function KnowledgeMap({ subject, notes, groups, selected, onNote, onGroup }: Props) {
  const area = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 1000, height: 500 });
  const [view, setView] = useState(initial);
  const [hover, setHover] = useState<string>();
  const drag = useRef<{ x: number; y: number; id: number } | null>(null);
  const fit = Math.min(1, size.width / 790, size.height / 490);
  const w = size.width / fit, h = size.height / fit;
  const { nodes, edges } = useMemo(() => layoutKnowledge(notes, subject, w, h), [notes, subject, w, h]);
  const focus = nodes.find(item => item.id === (hover ?? selected));

  useLayoutEffect(() => {
    const el = area.current!;
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (width && height) setSize({ width, height });
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  function zoomBy(ratio: number, x = 0, y = 0) {
    setView(prev => {
      const zoom = Math.max(.65, Math.min(3.5, prev.zoom * ratio));
      const factor = zoom / prev.zoom;
      return { zoom, x: x + (prev.x - x) * factor, y: y + (prev.y - y) * factor };
    });
  }

  useLayoutEffect(() => {
    const el = area.current!;
    function zoomAtPointer(event: WheelEvent) {
      // Keep ordinary page scrolling until the map has focus.
      if (!event.ctrlKey && !el.contains(document.activeElement) && !el.closest('dialog')) return;
      if (event.target instanceof Element && event.target.closest('.knowledge-zoom')) return;
      event.preventDefault();
      const rect = el.getBoundingClientRect();
      zoomBy(Math.exp(-clamp(event.deltaY, 140) * .0028),
        event.clientX - rect.left - rect.width / 2, event.clientY - rect.top - rect.height / 2);
    }
    el.addEventListener('wheel', zoomAtPointer, { passive: false });
    return () => el.removeEventListener('wheel', zoomAtPointer);
  }, []);

  function move(dx: number, dy: number) {
    setView(prev => ({ ...prev, x: clamp(prev.x + dx, size.width * prev.zoom / 2),
      y: clamp(prev.y + dy, size.height * prev.zoom / 2) }));
  }
  function keys(event: KeyboardEvent) {
    switch (event.key) {
      case '+': case '=': zoomBy(1.2); break;
      case '-': zoomBy(1 / 1.2); break;
      case '0': setView(initial); break;
      case 'ArrowRight': move(-40, 0); break;
      case 'ArrowLeft': move(40, 0); break;
      case 'ArrowDown': move(0, -40); break;
      case 'ArrowUp': move(0, 40); break;
      default: return;
    }
    event.preventDefault();
  }

  return (
    <div ref={area} className="knowledge-map" role="group" tabIndex={0} aria-label="Note graph. Drag to pan, use plus and minus to zoom, and zero to fit."
      onKeyDown={keys}
      onPointerDown={event => {
        if (event.button !== 0 || (event.target as Element).closest('button')) return;
        event.currentTarget.focus({ preventScroll: true });
        event.currentTarget.setPointerCapture(event.pointerId);
        drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
      }}
      onPointerMove={event => {
        const start = drag.current;
        if (!start || start.id !== event.pointerId) return;
        move(event.clientX - start.x, event.clientY - start.y);
        start.x = event.clientX; start.y = event.clientY;
      }}
      onLostPointerCapture={() => { drag.current = null; }}>
      <div className="knowledge-plane" style={{ width: w, height: h,
        transform: 'translate(-50%, -50%) translate(' + view.x + 'px,' + view.y + 'px) scale(' + fit * view.zoom + ')' }}>
        <svg width={w} height={h} aria-hidden="true">
          {edges.map(({ a, b, cross }) => (
            <line key={a.id + '/' + b.id} x1={a.x} y1={a.y} x2={b.x} y2={b.y}
              data-cross={cross} data-focus={focus ? a === focus || b === focus ? 'near' : 'far' : undefined} />
          ))}
        </svg>
        {nodes.map(item => {
          const isNote = item.kind === 'note';
          const active = focus === item;
          const radius = item.kind === 'subject' ? 10 : isNote ? 4 + Math.min(3, item.neighbours.size * .52) : 7 + Math.min(3, item.neighbours.size / 3);
          return (
            <button key={item.id} type="button" className="knowledge-node"
              data-kind={item.kind} data-note-id={isNote ? item.id : undefined}
              data-colour={groups.indexOf(item.group) % 7}
              data-focus={focus ? active ? 'active' : focus.neighbours.has(item.id) ? 'near' : 'far' : undefined}
              aria-label={isNote ? item.title : item.kind === 'group' ? 'Filter by ' + item.title : 'Show all ' + subject + ' notes'}
              aria-pressed={isNote ? selected === item.id : undefined}
              style={{ left: item.x, top: item.y, width: item.width, '--dot': 2 * radius + 'px' } as CSSProperties}
              onPointerEnter={event => { if (event.pointerType === 'mouse') setHover(item.id); }}
              onPointerLeave={() => setHover(undefined)}
              onFocus={event => {
                if (!event.currentTarget.matches(':focus-visible')) return;
                setHover(item.id);
                const box = area.current!.getBoundingClientRect(), target = event.currentTarget.getBoundingClientRect();
                if (target.left < box.left || target.right > box.right || target.top < box.top || target.bottom > box.bottom) {
                  setView(prev => ({ ...prev, x: (w / 2 - item.x) * fit * prev.zoom, y: (h / 2 - item.y) * fit * prev.zoom }));
                }
              }}
              onBlur={() => setHover(undefined)}
              onClick={() => {
                setHover(undefined);
                if (isNote) onNote(item.id);
                else { setView(initial); onGroup(item.group); }
              }}>
              <span className="knowledge-dot" aria-hidden="true" />
              <span className="knowledge-label">{item.label}</span>
            </button>
          );
        })}
      </div>
      <div className="knowledge-zoom">
        <button type="button" aria-label="Zoom out" title="Zoom out (−)" onClick={() => zoomBy(1 / 1.25)}><Minus /></button>
        <button type="button" aria-label="Fit graph" title="Fit graph (0)" onClick={() => setView(initial)}><Crosshair /></button>
        <button type="button" aria-label="Zoom in" title="Zoom in (+)" onClick={() => zoomBy(1.25)}><Plus /></button>
      </div>
    </div>
  );
}
