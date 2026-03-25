'use client';

import { useState } from 'react';
import { Check, RefreshCw, Copy } from 'lucide-react';

interface Palette {
  name: string;
  primary: string;
  secondary: string;
  accent: string;
  neutral: string;
  background: string;
  rationale: string;
}

interface Props {
  palettes: Palette[];
  selectedPalette: Record<string, string> | null;
  onSelect: (index: number) => void;
  onRegenerate: () => void;
  disabled: boolean;
}

function ColorSwatch({ color, label }: { color: string; label: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(color);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <button onClick={handleCopy} className="group flex-1 text-center cursor-pointer" title={`Copy ${color}`}>
      <div
        className="h-12 rounded-lg mb-1 group-hover:ring-2 ring-accent/30 transition-all"
        style={{ backgroundColor: color }}
      />
      <div className="flex items-center justify-center gap-0.5">
        <span className="text-[10px] font-mono text-muted">{color}</span>
        {copied ? (
          <Check className="w-2.5 h-2.5 text-green-500" />
        ) : (
          <Copy className="w-2.5 h-2.5 text-muted/0 group-hover:text-muted/60 transition-colors" />
        )}
      </div>
      <span className="text-[9px] text-muted/60 uppercase tracking-wider">{label}</span>
    </button>
  );
}

export default function PalettesSection({ palettes, selectedPalette, onSelect, onRegenerate, disabled }: Props) {
  return (
    <section className="mb-12">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold">Color palettes</h2>
        <button
          onClick={onRegenerate}
          disabled={disabled}
          className="flex items-center gap-1.5 text-xs text-muted hover:text-ink transition-colors disabled:opacity-30 cursor-pointer disabled:cursor-default"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Regenerate
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {palettes.map((p, i) => {
          const isSelected = selectedPalette?.name === p.name;
          return (
            <button
              key={p.name}
              onClick={() => !selectedPalette && onSelect(i)}
              disabled={disabled || (!!selectedPalette && !isSelected)}
              className={`text-left p-4 rounded-xl border transition-all cursor-pointer disabled:cursor-default ${
                isSelected
                  ? 'border-accent ring-2 ring-accent/20'
                  : selectedPalette
                  ? 'border-border opacity-50'
                  : 'border-border hover:border-accent/40 hover:shadow-sm'
              } bg-white`}
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-medium text-sm">{p.name}</h3>
                {isSelected && <Check className="w-4 h-4 text-accent" />}
              </div>
              <div className="flex gap-2">
                <ColorSwatch color={p.primary} label="Primary" />
                <ColorSwatch color={p.secondary} label="Secondary" />
                <ColorSwatch color={p.accent} label="Accent" />
                <ColorSwatch color={p.neutral} label="Neutral" />
                <ColorSwatch color={p.background} label="BG" />
              </div>
              <p className="text-xs text-muted mt-3 leading-relaxed">{p.rationale}</p>
            </button>
          );
        })}
      </div>
    </section>
  );
}
