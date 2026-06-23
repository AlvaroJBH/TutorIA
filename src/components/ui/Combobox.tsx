import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Input } from './Input';

export interface ComboboxOption {
  value: string;
  label: string;
  hint?: string;
}

export interface ComboboxProps {
  label?: string;
  placeholder?: string;
  options: ComboboxOption[];
  value: string;
  onChange: (value: string) => void;
  emptyMessage?: string;
}

/** Lightweight combobox: typed search over an option list. */
export function Combobox({
  label,
  placeholder = 'Buscar…',
  options,
  value,
  onChange,
  emptyMessage = 'Sin resultados',
}: ComboboxProps) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const ref = useRef<HTMLDivElement | null>(null);

  const selected = options.find((o) => o.value === value);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const filtered = query
    ? options.filter((o) => o.label.toLowerCase().includes(query.toLowerCase()))
    : options;

  return (
    <div ref={ref} className="relative w-full">
      {label && <p className="field-label">{label}</p>}
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="field-input flex items-center justify-between gap-2 text-left"
      >
        <span className={selected ? 'text-ink' : 'text-ink-faint'}>
          {selected ? selected.label : placeholder}
        </span>
        <ChevronDown
          size={16}
          className={['text-ink-muted transition-transform', open ? 'rotate-180' : ''].join(
            ' ',
          )}
        />
      </button>
      {open && (
        <div className="paper-card absolute left-0 right-0 top-full z-30 mt-1 max-h-72 overflow-y-auto p-1 shadow-lifted">
          <div className="px-1 pb-1">
            <Input
              autoFocus
              placeholder="Buscar…"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActiveIdx(0);
              }}
              onKeyDown={(e) => {
                if (e.key === 'ArrowDown') {
                  e.preventDefault();
                  setActiveIdx((i) => Math.min(filtered.length - 1, i + 1));
                }
                if (e.key === 'ArrowUp') {
                  e.preventDefault();
                  setActiveIdx((i) => Math.max(0, i - 1));
                }
                if (e.key === 'Enter' && filtered[activeIdx]) {
                  e.preventDefault();
                  onChange(filtered[activeIdx].value);
                  setOpen(false);
                  setQuery('');
                }
                if (e.key === 'Escape') setOpen(false);
              }}
            />
          </div>
          <ul role="listbox" className="py-1">
            {filtered.length === 0 ? (
              <li className="px-3 py-2 text-sm text-ink-muted">{emptyMessage}</li>
            ) : (
              filtered.map((o, i) => {
                const active = o.value === value;
                const focused = i === activeIdx;
                return (
                  <li key={o.value} role="option" aria-selected={active}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIdx(i)}
                      onClick={() => {
                        onChange(o.value);
                        setOpen(false);
                        setQuery('');
                      }}
                      className={[
                        'flex w-full items-start justify-between gap-3 rounded-md px-3 py-2 text-left text-sm transition-colors',
                        focused ? 'bg-paper-deep' : '',
                        active ? 'font-semibold text-ink' : 'text-ink-soft',
                      ].join(' ')}
                    >
                      <span className="truncate">{o.label}</span>
                      {o.hint && (
                        <span className="shrink-0 font-mono text-[10px] uppercase text-ink-faint">
                          {o.hint}
                        </span>
                      )}
                    </button>
                  </li>
                );
              })
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
