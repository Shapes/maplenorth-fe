'use client';

import { useEffect, useState, useCallback } from 'react';
import { useParams } from 'next/navigation';
import { useAuth } from '../../../lib/auth';
import { apiFetch } from '../../../lib/api';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';
import NamesSection from '../../../components/brand/NamesSection';
import PalettesSection from '../../../components/brand/PalettesSection';
import LogosSection from '../../../components/brand/LogosSection';
import IllustrationsSection from '../../../components/brand/IllustrationsSection';
import CopySection from '../../../components/brand/CopySection';
import ExportBar from '../../../components/brand/ExportBar';
import { Loader2, Sparkles } from 'lucide-react';
import posthog from 'posthog-js';

interface Project {
  id: string;
  name: string | null;
  brief: Record<string, unknown>;
  status: string;
  selected_name: string | null;
  selected_palette: Record<string, string> | null;
  result: Record<string, unknown> | null;
  created_at: string;
  updated_at: string;
}

export default function ProjectPage() {
  const params = useParams();
  const projectId = params.id as string;
  const { session } = useAuth();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchProject = useCallback(async () => {
    if (!session?.access_token) return;
    try {
      const data = await apiFetch(`/api/projects/${projectId}`, {
        token: session.access_token,
      });
      setProject(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load project');
    } finally {
      setLoading(false);
    }
  }, [projectId, session?.access_token]);

  useEffect(() => {
    fetchProject();
  }, [fetchProject]);

  // Auto-trigger Phase 2 when project is in brief_analyzed state
  useEffect(() => {
    if (!project || !session?.access_token) return;
    if (project.status === 'brief_analyzed') {
      triggerGeneration();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [project?.status]);

  const triggerGeneration = async () => {
    if (!session?.access_token) return;
    setGenerating(true);
    try {
      const data = await apiFetch(`/api/projects/${projectId}/generate`, {
        method: 'POST',
        token: session.access_token,
      });
      setProject(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Generation failed');
    } finally {
      setGenerating(false);
    }
  };

  const handleSelectName = async (name: string) => {
    if (!session?.access_token) return;
    await apiFetch(`/api/projects/${projectId}/select-name`, {
      method: 'POST',
      token: session.access_token,
      body: JSON.stringify({ name }),
    });
    setProject(prev => prev ? { ...prev, selected_name: name, name } : prev);
  };

  const handleSelectPalette = async (index: number) => {
    if (!session?.access_token) return;
    setGenerating(true);
    try {
      const data = await apiFetch(`/api/projects/${projectId}/select-palette`, {
        method: 'POST',
        token: session.access_token,
        body: JSON.stringify({ palette_index: index }),
      });
      setProject(data);
      posthog.capture('brand_generated');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed');
    } finally {
      setGenerating(false);
    }
  };

  const handleRegenerate = async (section: string) => {
    if (!session?.access_token) return;
    setGenerating(true);
    try {
      const data = await apiFetch(`/api/projects/${projectId}/regenerate`, {
        method: 'POST',
        token: session.access_token,
        body: JSON.stringify({ section }),
      });
      setProject(data);
      posthog.capture('section_regenerated', { section });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Regeneration failed');
    } finally {
      setGenerating(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-6 h-6 animate-spin text-accent" />
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-red-500 text-sm">{error || 'Project not found'}</p>
      </div>
    );
  }

  const result = project.result || {};
  const names = (result.names as Array<{ name: string; rationale: string; domain_available_hint: string }>) || [];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const palettes = (result.palettes as any[]) || [];
  const logos = (result.logos as Array<{ url: string; width?: number; height?: number }>) || [];
  const illustrations = (result.illustrations as Array<{ url: string; width?: number; height?: number }>) || [];
  const copy = result.copy as { taglines: string[]; short_description: string; long_description: string; brand_story: string } | undefined;
  const needsNaming = project.brief?.needs_naming || !project.brief?.business_name;
  const brandName = project.selected_name || project.name;
  const isGenerating = generating || ['generating_names_palettes', 'generating_visuals'].includes(project.status);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1 max-w-5xl mx-auto px-6 py-10 w-full">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-3xl md:text-4xl font-black">
            {brandName || 'Your Brand'}
          </h1>
          {copy?.taglines?.[0] && (
            <p className="text-lg text-muted mt-1">{copy.taglines[0]}</p>
          )}
          {isGenerating && (
            <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-accent/10 text-accent text-sm font-medium rounded-lg">
              <Sparkles className="w-4 h-4 animate-pulse" />
              AI is generating your brand...
            </div>
          )}
        </div>

        {/* Names section */}
        {needsNaming && names.length > 0 && (
          <NamesSection
            names={names}
            selectedName={project.selected_name}
            onSelect={handleSelectName}
            onRegenerate={() => handleRegenerate('names')}
            disabled={isGenerating}
          />
        )}

        {/* Palettes section */}
        {palettes.length > 0 && (
          <PalettesSection
            palettes={palettes}
            selectedPalette={project.selected_palette}
            onSelect={handleSelectPalette}
            onRegenerate={() => handleRegenerate('palette')}
            disabled={isGenerating}
          />
        )}

        {/* Logos section */}
        {logos.length > 0 && (
          <LogosSection
            logos={logos}
            onRegenerate={() => handleRegenerate('logos')}
            disabled={isGenerating}
          />
        )}

        {/* Illustrations section */}
        {illustrations.length > 0 && (
          <IllustrationsSection
            illustrations={illustrations}
            onRegenerate={() => handleRegenerate('illustrations')}
            disabled={isGenerating}
          />
        )}

        {/* Copy section */}
        {copy && (
          <CopySection
            copy={copy}
            onRegenerate={() => handleRegenerate('copy')}
            disabled={isGenerating}
          />
        )}
      </main>

      {/* Export bar */}
      {project.status === 'completed' && (
        <ExportBar projectId={project.id} brandName={brandName || 'brand'} />
      )}

      <Footer />
    </div>
  );
}
