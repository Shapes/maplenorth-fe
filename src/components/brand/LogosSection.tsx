'use client';

import { useState } from 'react';
import { RefreshCw, Download, X } from 'lucide-react';
import Image from 'next/image';

interface Logo {
  url: string;
  width?: number;
  height?: number;
}

interface Props {
  logos: Logo[];
  onRegenerate: () => void;
  disabled: boolean;
}

export default function LogosSection({ logos, onRegenerate, disabled }: Props) {
  const [enlarged, setEnlarged] = useState<string | null>(null);

  return (
    <section className="mb-12">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold">Logo variations</h2>
        <button
          onClick={onRegenerate}
          disabled={disabled}
          className="flex items-center gap-1.5 text-xs text-muted hover:text-ink transition-colors disabled:opacity-30 cursor-pointer disabled:cursor-default"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Regenerate
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {logos.map((logo, i) => (
          <div
            key={i}
            className="bg-ink/90 rounded-xl p-6 flex items-center justify-center aspect-square cursor-pointer hover:ring-2 ring-accent/30 transition-all relative group"
            onClick={() => setEnlarged(logo.url)}
          >
            <Image
              src={logo.url}
              alt={`Logo variation ${i + 1}`}
              width={logo.width || 400}
              height={logo.height || 400}
              className="max-w-full max-h-full object-contain"
              unoptimized
            />
            <a
              href={logo.url}
              download={`logo-${i + 1}.png`}
              onClick={(e) => e.stopPropagation()}
              className="absolute top-3 right-3 p-1.5 bg-white/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white/20"
            >
              <Download className="w-4 h-4 text-white" />
            </a>
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {enlarged && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-8"
          onClick={() => setEnlarged(null)}
        >
          <button
            className="absolute top-6 right-6 text-white/60 hover:text-white cursor-pointer"
            onClick={() => setEnlarged(null)}
          >
            <X className="w-6 h-6" />
          </button>
          <Image
            src={enlarged}
            alt="Logo enlarged"
            width={800}
            height={800}
            className="max-w-full max-h-full object-contain"
            unoptimized
          />
        </div>
      )}
    </section>
  );
}
