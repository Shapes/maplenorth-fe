'use client';

import { Download, Share2 } from 'lucide-react';
import { useAuth } from '../../lib/auth';
import { useState } from 'react';
import posthog from 'posthog-js';

const API_URL = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000').replace(/\/+$/, '');

interface Props {
  projectId: string;
  brandName: string;
}

export default function ExportBar({ projectId, brandName }: Props) {
  const { session } = useAuth();
  const [downloading, setDownloading] = useState(false);

  const handleDownloadZip = async () => {
    if (!session?.access_token) return;
    setDownloading(true);
    try {
      const res = await fetch(`${API_URL}/api/projects/${projectId}/export/zip`, {
        headers: { Authorization: `Bearer ${session.access_token}` },
      });
      if (!res.ok) throw new Error('Download failed');

      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${brandName}-brand-kit.zip`;
      a.click();
      URL.revokeObjectURL(url);
      posthog.capture('export_downloaded', { format: 'zip' });
    } catch {
      alert('Download failed. Please try again.');
    } finally {
      setDownloading(false);
    }
  };

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      await navigator.share({ title: `${brandName} — Brand Kit`, url });
    } else {
      await navigator.clipboard.writeText(url);
      alert('Link copied to clipboard!');
    }
  };

  return (
    <div className="sticky bottom-0 bg-white/90 backdrop-blur-sm border-t border-border z-40">
      <div className="max-w-5xl mx-auto px-6 py-3 flex items-center justify-between">
        <span className="text-sm font-medium">{brandName} brand kit</span>
        <div className="flex items-center gap-3">
          <button
            onClick={handleShare}
            className="flex items-center gap-1.5 px-4 py-2 text-sm border border-border rounded-lg hover:bg-surface transition-colors cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5" />
            Share
          </button>
          <button
            onClick={handleDownloadZip}
            disabled={downloading}
            className="flex items-center gap-1.5 px-4 py-2 bg-accent text-white text-sm font-medium rounded-lg hover:bg-accent/90 transition-colors disabled:opacity-50 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            {downloading ? 'Downloading...' : 'Download ZIP'}
          </button>
        </div>
      </div>
    </div>
  );
}
