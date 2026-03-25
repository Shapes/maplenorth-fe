'use client';

import { useCallback, useEffect, useState } from 'react';
import { useAuth } from '../lib/auth';

const API_URL = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000').replace(/\/+$/, '');

interface UsageData {
  projectsUsed: number;
  projectsLimit: number;
  projectsRemaining: number;
  resetsAt: string | null;
  loading: boolean;
  error: string | null;
}

export function useUsage(): UsageData & { refresh: () => void } {
  const { session } = useAuth();
  const [data, setData] = useState<UsageData>({
    projectsUsed: 0,
    projectsLimit: 3,
    projectsRemaining: 3,
    resetsAt: null,
    loading: true,
    error: null,
  });

  const fetchUsage = useCallback(async () => {
    if (!session?.access_token) {
      setData(prev => ({ ...prev, loading: false }));
      return;
    }

    try {
      const res = await fetch(`${API_URL}/api/usage`, {
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
      });

      if (!res.ok) throw new Error('Failed to fetch usage');

      const json = await res.json();
      setData({
        projectsUsed: json.projects_used ?? 0,
        projectsLimit: json.projects_limit ?? 3,
        projectsRemaining: json.projects_remaining ?? 3,
        resetsAt: json.resets_at ?? null,
        loading: false,
        error: null,
      });
    } catch (err) {
      setData(prev => ({
        ...prev,
        loading: false,
        error: err instanceof Error ? err.message : 'Failed to load usage',
      }));
    }
  }, [session?.access_token]);

  useEffect(() => {
    fetchUsage();
  }, [fetchUsage]);

  return { ...data, refresh: fetchUsage };
}
