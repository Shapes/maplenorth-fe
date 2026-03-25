'use client';

import { RefreshCw, Check, Copy } from 'lucide-react';
import { useState } from 'react';

interface BrandCopy {
  taglines: string[];
  short_description: string;
  long_description: string;
  brand_story: string;
}

interface Props {
  copy: BrandCopy;
  onRegenerate: () => void;
  disabled: boolean;
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  return (
    <button
      onClick={() => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      }}
      className="flex-shrink-0 p-1 text-muted hover:text-ink transition-colors cursor-pointer"
      title="Copy to clipboard"
    >
      {copied ? <Check className="w-3.5 h-3.5 text-green-500" /> : <Copy className="w-3.5 h-3.5" />}
    </button>
  );
}

export default function CopySection({ copy, onRegenerate, disabled }: Props) {
  return (
    <section className="mb-12">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold">Brand copy</h2>
        <button
          onClick={onRegenerate}
          disabled={disabled}
          className="flex items-center gap-1.5 text-xs text-muted hover:text-ink transition-colors disabled:opacity-30 cursor-pointer disabled:cursor-default"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Regenerate
        </button>
      </div>

      {/* Taglines */}
      <div className="mb-6">
        <h3 className="text-sm font-medium text-muted mb-2">Taglines</h3>
        <div className="flex flex-wrap gap-2">
          {copy.taglines.map((t, i) => (
            <div
              key={i}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-border rounded-lg"
            >
              <span className="text-sm">{t}</span>
              <CopyButton text={t} />
            </div>
          ))}
        </div>
      </div>

      {/* Short description */}
      <div className="mb-6">
        <h3 className="text-sm font-medium text-muted mb-2">Short description</h3>
        <div className="flex items-start gap-2 p-4 bg-white border border-border rounded-xl">
          <p className="text-sm leading-relaxed flex-1">{copy.short_description}</p>
          <CopyButton text={copy.short_description} />
        </div>
      </div>

      {/* Long description */}
      <div className="mb-6">
        <h3 className="text-sm font-medium text-muted mb-2">Long description</h3>
        <div className="flex items-start gap-2 p-4 bg-white border border-border rounded-xl">
          <p className="text-sm leading-relaxed flex-1">{copy.long_description}</p>
          <CopyButton text={copy.long_description} />
        </div>
      </div>

      {/* Brand story */}
      <div>
        <h3 className="text-sm font-medium text-muted mb-2">Brand story</h3>
        <div className="flex items-start gap-2 p-4 bg-white border border-border rounded-xl">
          <div className="flex-1 text-sm leading-relaxed whitespace-pre-line">{copy.brand_story}</div>
          <CopyButton text={copy.brand_story} />
        </div>
      </div>
    </section>
  );
}
