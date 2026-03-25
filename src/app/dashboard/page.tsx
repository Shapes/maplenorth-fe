'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useAuth } from '../../lib/auth';
import { apiFetch } from '../../lib/api';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import UsageBar from '../../components/UsageBar';
import LimitReached from '../../components/LimitReached';
import { useUsage } from '../../hooks/useUsage';
import { Plus, Loader2 } from 'lucide-react';

interface Project {
  id: string;
  name: string | null;
  status: string;
  selected_palette: Record<string, string> | null;
  result: Record<string, unknown> | null;
  created_at: string;
}

export default function DashboardPage() {
  const { user, session, loading: authLoading, signInWithGoogle } = useAuth();
  const { projectsRemaining, loading: usageLoading } = useUsage();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!session?.access_token) {
      setLoading(false);
      return;
    }

    apiFetch('/api/projects', { token: session.access_token })
      .then(setProjects)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [session?.access_token]);

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-6 h-6 animate-spin text-accent" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-2">Sign in to view your dashboard</h1>
            <p className="text-sm text-muted mb-6">Your brand projects will appear here.</p>
            <button
              onClick={signInWithGoogle}
              className="px-6 py-2.5 bg-accent text-white font-medium rounded-xl hover:bg-accent/90 transition-colors cursor-pointer"
            >
              Sign in with Google
            </button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const isLimitReached = !usageLoading && projectsRemaining <= 0;

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1 max-w-5xl mx-auto px-6 py-10 w-full">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Your brands</h1>
          {!isLimitReached && (
            <Link
              href="/create"
              className="flex items-center gap-1.5 px-4 py-2 bg-accent text-white text-sm font-medium rounded-lg hover:bg-accent/90 transition-colors"
            >
              <Plus className="w-4 h-4" />
              New brand
            </Link>
          )}
        </div>

        <UsageBar />

        {isLimitReached && (
          <div className="mt-6">
            <LimitReached />
          </div>
        )}

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-5 h-5 animate-spin text-muted" />
          </div>
        ) : projects.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-muted text-sm mb-4">No brand projects yet.</p>
            <Link
              href="/create"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-accent text-white text-sm font-medium rounded-xl hover:bg-accent/90 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Create your first brand
            </Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-4 mt-6">
            {projects.map((p) => {
              const palette = p.selected_palette;
              const logos = (p.result?.logos as Array<{ url: string }>) || [];
              const firstLogo = logos[0]?.url;

              return (
                <Link
                  key={p.id}
                  href={`/projects/${p.id}`}
                  className="bg-white border border-border rounded-xl overflow-hidden hover:shadow-sm hover:border-accent/30 transition-all"
                >
                  {/* Color bar or logo thumbnail */}
                  {palette ? (
                    <div className="flex h-2">
                      <div className="flex-1" style={{ backgroundColor: palette.primary }} />
                      <div className="flex-1" style={{ backgroundColor: palette.secondary }} />
                      <div className="flex-1" style={{ backgroundColor: palette.accent }} />
                      <div className="flex-1" style={{ backgroundColor: palette.neutral }} />
                      <div className="flex-1" style={{ backgroundColor: palette.background }} />
                    </div>
                  ) : (
                    <div className="h-2 bg-surface" />
                  )}

                  <div className="p-4">
                    <div className="flex items-start gap-3">
                      {firstLogo && (
                        <div className="w-10 h-10 bg-ink/90 rounded-lg flex-shrink-0 overflow-hidden flex items-center justify-center">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={firstLogo} alt="" className="w-8 h-8 object-contain" />
                        </div>
                      )}
                      <div className="min-w-0">
                        <h3 className="font-bold text-sm truncate">
                          {p.name || 'Unnamed brand'}
                        </h3>
                        <p className="text-xs text-muted capitalize">{p.status.replace(/_/g, ' ')}</p>
                      </div>
                    </div>
                    <p className="text-[10px] text-muted/60 mt-3">
                      {new Date(p.created_at).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
