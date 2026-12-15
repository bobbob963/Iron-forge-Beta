import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, ChevronRight, ExternalLink, LibraryBig, List, Maximize2, Minimize2, Search, Waypoints, X } from 'lucide-react';
import KnowledgeMap from './KnowledgeMap';
import { excerpt, groupNotes, relatedNotes, searchNotes, searchTerms, type KnowledgeNote } from './knowledge';
import './knowledge.css';

type Props = { subject: string; year: string; notes: KnowledgeNote[]; touring?: boolean; preview?: boolean };

function Highlight({ text, terms }: { text: string; terms: string[] }) {
  if (!terms.length) return text;
  const pattern = [...new Set(terms)].sort((a, b) => b.length - a.length).join('|').replaceAll('.', '\\.');
  return text.split(new RegExp('(' + pattern + ')', 'gi')).map((part, i) => i % 2 ? <mark key={i}>{part}</mark> : part);
}

function NoteReader({ note, notes, terms, onRead, onClose }: {
  note: KnowledgeNote; notes: KnowledgeNote[]; terms: string[]; onRead: (id: string) => void; onClose: () => void;
}) {
  const panel = useRef<HTMLElement>(null);
  const links = relatedNotes(note, notes);
  useLayoutEffect(() => {
    const reader = panel.current;
    if (!reader) return;
    reader.focus({ preventScroll: true });
    const bounds = reader.getBoundingClientRect();
    if (bounds.bottom > window.innerHeight || bounds.top < 65) reader.scrollIntoView({ block: 'center', behavior: 'instant' });
  }, []);
  return (
    <article className="knowledge-reader" tabIndex={-1} aria-label={note.title} ref={panel}>
      <header>
        <span>{note.group}</span>
        <button type="button" aria-label="Close note" title="Close note (Esc)" onClick={onClose}><X /></button>
      </header>
      <h3><Highlight text={note.title} terms={terms} /></h3>
      {note.points.map((point, index) => {
        const reference = point.indexOf('· 4BI1');
        return (
          <p key={index}>
            <Highlight text={reference < 0 ? point : point.slice(0, reference)} terms={terms} />
            {reference >= 0 && <span className="knowledge-reference"><Highlight text={point.slice(reference)} terms={terms} /></span>}
          </p>
        );
      })}
      {note.buttonUrl && <a href={note.buttonUrl} target="_blank" rel="noreferrer">
        {note.buttonLabel ?? 'Open link'}<ExternalLink aria-hidden="true" size={15} />
      </a>}
      {links.length > 0 && <section>
        <h4>Linked notes</h4>
        {links.map(link => <button type="button" key={link.id} onClick={() => onRead(link.id)}>
          <Waypoints aria-hidden="true" />{link.title}<ChevronRight aria-hidden="true" />
        </button>)}
      </section>}
    </article>
  );
}

export default function GeneralHub({ subject, year, notes, touring = false, preview = false }: Props) {
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState('');
  const [mode, setMode] = useState<'graph' | 'list'>('graph');
  const [selected, setSelected] = useState<string>();
  const [wide, setWide] = useState(false);
  const hub = useRef<HTMLDetailsElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const origin = useRef<HTMLElement | null>(null);
  const readOnly = touring || preview;
  const groups = useMemo(() => [...groupNotes(notes).keys()], [notes]);
  const matches = useMemo(() => searchNotes(notes, query, group), [notes, query, group]);
  const terms = searchTerms(query);
  const note = notes.find(item => item.id === selected);
  const graph = mode === 'graph';
  const filtered = Boolean(query.trim() || group);
  const withPanel = Boolean(note || (graph && filtered));

  function clear() {
    setQuery(''); setGroup(''); setSelected(undefined);
    search.current?.focus();
  }
  function closeNote() {
    // Restore focus before removing the reader. A second Escape should clear
    // the query even when it follows immediately inside the full-screen dialog.
    const prev = origin.current;
    if (prev?.isConnected) prev.focus({ preventScroll: true });
    else search.current?.focus({ preventScroll: true });
    setSelected(undefined);
  }
  function readNote(id: string) {
    if (!note) origin.current = document.activeElement as HTMLElement;
    setSelected(id);
  }

  useLayoutEffect(() => {
    const el = dialog.current;
    if (wide && el && !el.open) el.showModal();
  }, [wide]);

  useEffect(() => {
    if (readOnly) return;
    function keyboard(event: KeyboardEvent) {
      if (event.defaultPrevented || event.ctrlKey || event.altKey || event.metaKey) return;
      if (event.key === '/' && !(event.target as Element)?.closest?.('input, textarea, select, [contenteditable]')) {
        if (!hub.current || document.querySelector('dialog[open]') && !wide) return;
        event.preventDefault();
        hub.current.open = true;
        search.current?.focus();
      }
      if (event.key !== 'Escape' || !hub.current?.open || (!wide && !hub.current.contains(event.target as Node))) return;
      if (note) { event.preventDefault(); closeNote(); }
      else if (filtered) { event.preventDefault(); clear(); }
    }
    window.addEventListener('keydown', keyboard);
    return () => window.removeEventListener('keydown', keyboard);
  }, [note, filtered, readOnly, wide]);

  const content = (
    <div className="knowledge-explorer" inert={readOnly} data-update={preview ? 'knowledge-preview' : undefined}>
      <div className="knowledge-toolbar">
        <div data-tour="general-notes" className="knowledge-search">
          <Search aria-hidden="true" size={17} />
          <input type="search" ref={search} readOnly={readOnly} aria-label="Search general knowledge"
            placeholder="Search notes, topics or references" value={query}
            onChange={event => { setQuery(event.target.value); setSelected(undefined); }}
            onKeyDown={event => {
              if (event.key === 'Enter' && matches.length && !readOnly) readNote(matches[0].id);
            }} />
          {query ? <button type="button" onClick={clear} aria-label="Clear search"><X /></button> : <kbd>/</kbd>}
        </div>
        <select aria-label="Filter by topic" value={group} disabled={readOnly}
          onChange={event => { setGroup(event.target.value); setSelected(undefined); }}>
          <option value="">All topics</option>
          {groups.map(name => <option key={name} value={name}>{name}</option>)}
        </select>
        <div className="knowledge-mode" role="group" aria-label="View notes">
          <button type="button" disabled={readOnly} aria-pressed={graph} onClick={() => setMode('graph')}>
            <Waypoints aria-hidden="true" />Graph
          </button>
          <button type="button" disabled={readOnly} aria-pressed={!graph} onClick={() => setMode('list')}>
            <List aria-hidden="true" />List
          </button>
        </div>
        {!readOnly && <button type="button" className="knowledge-expand" aria-label={wide ? 'Exit full screen' : 'Full screen'}
          title={wide ? 'Exit full screen' : 'Full screen'} onClick={() => wide ? dialog.current?.close() : setWide(true)}>
          {wide ? <Minimize2 /> : <Maximize2 />}
        </button>}
      </div>
      {matches.length === 0 ? (
        <div className="knowledge-empty">
          <Search aria-hidden="true" size={26} />
          <h3>No matching notes</h3>
          <p>Try another term or search all topics in {subject}.</p>
          <button type="button" onClick={clear}>Show all notes</button>
        </div>
      ) : (
        <div className="knowledge-body" data-split={withPanel} data-mode={mode}>
          {graph && <KnowledgeMap key={JSON.stringify([query, group])} subject={subject === 'Bio' ? 'Biology' : subject}
            notes={matches} groups={groups} selected={selected} onNote={readNote}
            onGroup={name => { setGroup(name); if (!name) setQuery(''); setSelected(undefined); }} />}
          {(!graph || (!note && filtered)) && (
            <div className="knowledge-list" key={query + '/' + group}>
              {[...groupNotes(matches)].map(([title, members]) => (
                <section key={title}>
                  <h3 data-colour={groups.indexOf(title) % 7}>{title}<span>{members.length}</span></h3>
                  {members.map(item => {
                    const snippet = excerpt(item, terms);
                    return (
                      <button type="button" key={item.id} data-note-id={item.id} aria-label={item.title}
                        aria-pressed={selected === item.id} onClick={() => readNote(item.id)}>
                        <span><Highlight text={item.title} terms={terms} /></span>
                        {snippet && <small><Highlight text={snippet} terms={terms} /></small>}
                        <ChevronRight aria-hidden="true" />
                      </button>
                    );
                  })}
                </section>
              ))}
            </div>
          )}
          {note && <NoteReader key={note.id} note={note} notes={notes} terms={terms} onRead={readNote} onClose={closeNote} />}
        </div>
      )}
      {!preview && <footer>
        <span role="status">{matches.length}{filtered ? ' of ' + notes.length : ''} {notes.length === 1 ? 'note' : 'notes'}</span>
        <span>{graph ? 'Select a note to read it. Drag to move the graph.' : 'Select a note to read it and follow its links.'}</span>
      </footer>}
    </div>
  );

  return (
    <details ref={hub} open className="revision-disclosure knowledge-hub" data-preview={preview}>
      <summary aria-label="General knowledge" className="revision-disclosure-heading">
        <LibraryBig className="revision-disclosure-icon" aria-hidden="true" />
        <h2>General knowledge</h2>
        <span className="revision-disclosure-context">{subject} · {year}</span>
        <ChevronDown className="revision-disclosure-chevron" aria-hidden="true" />
      </summary>
      <div className="revision-disclosure-body">
        {!wide && content}
        <dialog ref={dialog} aria-label="General knowledge" onClose={() => setWide(false)}>
          {wide && content}
        </dialog>
      </div>
    </details>
  );
}
