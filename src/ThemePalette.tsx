import { useLayoutEffect, useRef, useState } from 'react';
import { ink, type Colours } from './themeColours';
import { Check, Lock, RotateCcw, SlidersHorizontal } from 'lucide-react';
import './themePalette.css';

const presets = [
  ['Slate', '#1C1F2A'], ['Sakura', '#EAA7BD'], ['Ember', '#DC793D'],
  ['Sea glass', '#469C92'], ['Iris', '#9876CC'], ['Ivory', '#F4E7CD'],
] as const;

type Theme = { id: string; name: string; button: string; panel: string };
type Props = { theme: Theme; unlocked: boolean; colours: Colours; onChange: (colours: Colours) => void };

export default function ThemePalette({ theme, unlocked, colours, onChange }: Props) {
  const probes = useRef<HTMLDivElement>(null);
  const [defaults, setDefaults] = useState({ primary: '#D98242', secondary: '#1C1F2A' });
  useLayoutEffect(() => {
    const canvas = document.createElement('canvas').getContext('2d');
    if (!canvas || !probes.current) return;
    function sample(element: Element) {
      canvas!.clearRect(0, 0, 1, 1);
      canvas!.fillStyle = getComputedStyle(element).backgroundColor;
      canvas!.fillRect(0, 0, 1, 1);
      return '#' + Array.from(canvas!.getImageData(0, 0, 1, 1).data.slice(0, 3), n => n.toString(16).padStart(2, '0')).join('').toUpperCase();
    }
    const [primary, secondary] = Array.from(probes.current.children, sample);
    setDefaults({ primary, secondary });
  }, [theme.id, unlocked]);
  return (
    <section aria-label="Colour palette" className="theme-editor">
      <div ref={probes} hidden aria-hidden="true"><i className={theme.button} /><i className={theme.panel} /></div>
      <header>
        <h2><SlidersHorizontal size={18} aria-hidden="true" /> Colour palette</h2>
        {unlocked ? (
          <button type="button" disabled={!colours.primary && !colours.secondary}
            onClick={() => onChange({})} title={'Restore both default colours for ' + theme.name}>
            <RotateCcw size={13} aria-hidden="true" /> Reset both
          </button>
        ) : <Lock size={17} aria-label="Locked" />}
      </header>
      <p>{unlocked ? 'Colours are saved for this theme on this device.' :
        'Unlock Cherry Blossom and Ocean Forge to customise colours.'}</p>
      {(['primary', 'secondary'] as const).map(role => {
        const label = role === 'primary' ? 'Primary' : 'Secondary';
        const value = colours[role] || defaults[role];
        return <fieldset key={role} disabled={!unlocked}>
          <legend>{role === 'primary' ? 'Buttons' : 'Highlight panels'}</legend>
          <div className="theme-swatches">
            <label>
              <input type="color" value={value} aria-label={label + ' custom colour'} onChange={e => onChange({ ...colours, [role]: e.target.value.toUpperCase() })} />
              <span>{value}</span>
            </label>
            {presets.map(([name, hex]) => <button key={name} type="button" className="colour-swatch"
              aria-label={label + ' ' + name + ' ' + hex} title={name + ' · ' + hex}
              aria-pressed={value === hex} style={{ backgroundColor: hex, color: ink(hex) }}
              onClick={() => onChange({ ...colours, [role]: hex })}>
              {value === hex && <Check size={14} strokeWidth={3} />}
            </button>)}
            {unlocked && <button type="button" disabled={!colours[role]} aria-label={'Reset ' + role + ' to default'}
              title={'Restore ' + role + ' colour'} onClick={() => {
                const next = { ...colours };
                delete next[role];
                onChange(next);
              }}><RotateCcw size={15} /></button>}
          </div>
        </fieldset>;
      })}
    </section>
  );
}
