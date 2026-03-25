'use client';

import { Check, RefreshCw } from 'lucide-react';

interface NameOption {
  name: string;
  rationale: string;
  domain_available_hint: string;
}

interface Props {
  names: NameOption[];
  selectedName: string | null;
  onSelect: (name: string) => void;
  onRegenerate: () => void;
  disabled: boolean;
}

export default function NamesSection({ names, selectedName, onSelect, onRegenerate, disabled }: Props) {
  return (
    <section className="mb-12">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold">Name options</h2>
        <button
          onClick={onRegenerate}
          disabled={disabled}
          className="flex items-center gap-1.5 text-xs text-muted hover:text-ink transition-colors disabled:opacity-30 cursor-pointer disabled:cursor-default"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Regenerate
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {names.map((n) => {
          const isSelected = selectedName === n.name;
          return (
            <button
              key={n.name}
              onClick={() => !selectedName && onSelect(n.name)}
              disabled={!!selectedName && !isSelected}
              className={`text-left p-4 rounded-xl border transition-all cursor-pointer disabled:cursor-default ${
                isSelected
                  ? 'bg-accent text-white border-accent'
                  : selectedName
                  ? 'bg-white border-border opacity-50'
                  : 'bg-white border-border hover:border-accent/40 hover:shadow-sm'
              }`}
            >
              <div className="flex items-start justify-between gap-1">
                <h3 className="font-bold text-sm">{n.name}</h3>
                {isSelected && <Check className="w-4 h-4 flex-shrink-0" />}
              </div>
              <p className={`text-xs mt-1 leading-relaxed ${isSelected ? 'text-white/80' : 'text-muted'}`}>
                {n.rationale}
              </p>
              <p className={`text-[10px] mt-2 font-mono ${isSelected ? 'text-white/60' : 'text-muted/60'}`}>
                {n.domain_available_hint}
              </p>
            </button>
          );
        })}
      </div>

      {selectedName && (
        <p className="mt-3 text-xs text-muted">
          Selected: <span className="font-medium text-ink">{selectedName}</span> — now pick a color palette below.
        </p>
      )}
    </section>
  );
}
