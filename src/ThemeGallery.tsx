import { useEffect, useRef, useState } from 'react';
import { Check, Eye, Lock, Maximize2, Pause, Play, X } from 'lucide-react';
import ThemePalette from './ThemePalette';
import type { Colours } from './themeColours';
import { ThemeLandscape } from './ThemeLandscape';
import './themeGallery.css';

type Theme = {
  id: string;
  name: string;
  button: string;
  panel: string;
  unlockAt: number;
  requiresRecall100?: boolean;
  description: string;
};

type Props = {
  themes: Theme[];
  active: Theme;
  unlockedIds: string[];
  stageCount: number;
  recall: number | null;
  onApply: (id: string) => void;
  colours: Colours;
  onChange: (colours: Colours) => void;
  paletteUnlocked: boolean;
  fullBackground: boolean;
  onFullBackgroundChange: (value: boolean) => void;
  calm: boolean;
  onCalmChange: (value: boolean) => void;
};

function requirement(theme: Theme) {
  return theme.requiresRecall100 ? '100% subject recall' : `${theme.unlockAt} stages`;
}

function UnlockMeter({ theme, stageCount, recall }: Pick<Props, 'stageCount' | 'recall'> & { theme: Theme }) {
  const current = theme.requiresRecall100 ? recall ?? 0 : stageCount;
  const target = theme.requiresRecall100 ? 100 : theme.unlockAt;
  return <div className="theme-meter">
    <div><span>{theme.requiresRecall100 ? 'Subject recall' : 'Stages unlocked'}</span>
      <strong>{theme.requiresRecall100 ? current + '%' : current + ' / ' + target}</strong>
    </div>
    <progress aria-label={theme.requiresRecall100 ? 'Subject recall' : 'Stages unlocked'} max={target} value={current} />
  </div>;
}

function LockedPreview({ theme, stageCount, recall, onClose }: Pick<Props, 'stageCount' | 'recall'> & {
  theme: Theme;
  onClose: () => void;
}) {
  const modal = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = modal.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return <dialog ref={modal} aria-labelledby="theme-preview-name" className="theme-preview"
    onCancel={onClose} onClick={e => { if (e.target === modal.current) onClose(); }}>
    <div>
      <button type="button" aria-label="Close preview" onClick={onClose}><X size={20} /></button>
      <ThemeLandscape id={theme.id} />
      <div className="theme-preview-body">
        <span className="theme-label"><Lock size={14} /> Locked preview</span>
        <h2 id="theme-preview-name">{theme.name}</h2>
        <p>{theme.description}</p>
        <p>{theme.requiresRecall100 ? 'Score 100% recall in a subject to unlock this theme.' :
          `Unlock ${theme.unlockAt - stageCount} more stages across either year to use this theme.`}</p>
        <UnlockMeter theme={theme} stageCount={stageCount} recall={recall} />
      </div>
    </div>
  </dialog>;
}

export default function ThemeGallery({ themes, active, unlockedIds, stageCount, recall, onApply,
  colours, onChange, paletteUnlocked, fullBackground, onFullBackgroundChange, calm, onCalmChange }: Props) {
  const artwork = useRef<HTMLDialogElement>(null);
  const [filter, setFilter] = useState('All');
  const [preview, setPreview] = useState<Theme | null>(null);
  const next = themes.find(theme => !unlockedIds.includes(theme.id));
  const visible = themes.filter(theme => filter === 'All' || unlockedIds.includes(theme.id) === (filter === 'Unlocked'));
  return (
    <section className="theme-gallery" aria-labelledby="theme-gallery-title">
      <header className="theme-heading">
        <div>
          <h1 id="theme-gallery-title">Themes</h1>
          <p>{unlockedIds.length} of {themes.length} unlocked{next && <> · Up next <b>{next.name}</b> at {requirement(next)}</>}</p>
        </div>
        <div className="theme-display" role="group" aria-label="Background settings">
          <button type="button" aria-label="Full-screen background" data-update="full-background"
            disabled={active.id === 'forge'} aria-pressed={fullBackground}
            aria-describedby="background-help" onClick={() => onFullBackgroundChange(!fullBackground)}>
            <Maximize2 aria-hidden="true" size={15} /> Full-screen background
            <span className="theme-switch" />
          </button>
          <button type="button" aria-pressed={calm} aria-label="Calm mode"
            title="Turn moving backgrounds and effects on or off" onClick={() => onCalmChange(!calm)}>
            {calm ? <Play size={15} /> : <Pause size={15} />} Calm mode
            <span className="theme-switch" />
          </button>
          <span id="background-help">{active.id === 'forge'
            ? 'Choose an illustrated theme for a full-screen background.'
            : 'Background size is saved separately for each theme.'}</span>
        </div>
      </header>
      <div className="theme-studio">
        <div className="theme-feature" data-tour="equipped-theme" data-preview={active.id}>
          {active.id === 'forge'
            ? <img className="theme-classic-mark" src={`${import.meta.env.BASE_URL}hammer.svg`} alt="" />
            : <ThemeLandscape id={active.id} />}
          {active.id !== 'forge' && (
            <button type="button" className="theme-artwork-open" aria-haspopup="dialog"
              onClick={() => artwork.current?.showModal()}>
              <Eye size={16} aria-hidden="true" /> View artwork
            </button>
          )}
          <div className="theme-caption" aria-live="polite">
            <span className="theme-label"><Check size={15} /> Active theme</span>
            <h2>{active.id === 'forge' ? <>Default <span>Forge</span></> : active.name}</h2>
            <p>{active.description}</p>
          </div>
        </div>
        <ThemePalette theme={active} colours={colours} unlocked={paletteUnlocked} onChange={onChange} />
      </div>
      <div className="theme-toolbar">
        <h2>Collection</h2>
        <div role="group" aria-label="Filter themes">
          {['All', 'Unlocked', 'Locked'].map(option => (
            <button key={option} type="button" aria-pressed={filter === option}
              onClick={() => setFilter(option)}>{option}</button>
          ))}
        </div>
      </div>
      <div className="theme-grid">
        {visible.map(theme => {
          const selected = active.id === theme.id;
          const unlocked = unlockedIds.includes(theme.id);
          return <button key={theme.id} type="button"
            className="theme-tile" data-artwork={theme.id} aria-pressed={selected}
            aria-label={unlocked ? (selected ? theme.name + ' active' : 'Apply ' + theme.name) : 'Preview ' + theme.name + ', locked until ' + requirement(theme)}
            onClick={() => unlocked ? onApply(theme.id) : setPreview(theme)}>
            <div className="theme-illustration">
              <ThemeLandscape id={theme.id} />
              {selected && <span className="theme-check"><Check size={16} strokeWidth={3} /></span>}
              {!unlocked && <span className="theme-peek"><Eye size={15} /> Preview</span>}
            </div>
            <span className="theme-status">
              <strong>{theme.name}</strong>
              <span>{selected ? 'Active' : unlocked ? 'Apply' : <><Lock size={12} /> {requirement(theme)}</>}</span>
            </span>
          </button>;
        })}
      </div>
      {!visible.length && <p className="theme-empty">You have unlocked every theme.</p>}
      {active.id !== 'forge' && (
        <dialog ref={artwork} className="theme-artwork" aria-label={active.name + ' artwork'}>
          <ThemeLandscape id={active.id} />
          <button type="button" aria-label="Close artwork" className="theme-artwork-close"
            onClick={() => artwork.current?.close()}><X size={21} aria-hidden="true" /></button>
          {!fullBackground && (
            <button type="button" className="theme-artwork-use" onClick={() => {
              artwork.current?.close();
              onFullBackgroundChange(true);
            }}>
              <Maximize2 size={16} aria-hidden="true" /> Use full-screen background
            </button>
          )}
        </dialog>
      )}
      {preview && <LockedPreview theme={preview} stageCount={stageCount} recall={recall} onClose={() => setPreview(null)} />}
    </section>
  );
}
