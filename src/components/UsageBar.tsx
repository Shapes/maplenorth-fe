'use client';

import { useUsage } from '../hooks/useUsage';
import { useAuth } from '../lib/auth';

export default function UsageBar() {
  const { user } = useAuth();
  const { projectsUsed, projectsLimit, loading } = useUsage();

  if (!user || loading) return null;

  const percentage = Math.min((projectsUsed / projectsLimit) * 100, 100);
  const isWarning = percentage >= 67 && percentage < 100;
  const isMaxed = percentage >= 100;

  let barColor = 'bg-accent';
  if (isMaxed) barColor = 'bg-red-500';
  else if (isWarning) barColor = 'bg-amber-500';

  return (
    <div className="mt-6 mb-2">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-xs text-muted">
          {projectsUsed} of {projectsLimit} brand projects this month
        </span>
        {isMaxed && (
          <span className="text-xs text-red-500 font-medium">Limit reached</span>
        )}
        {isWarning && (
          <span className="text-xs text-amber-600 font-medium">
            {projectsLimit - projectsUsed} remaining
          </span>
        )}
      </div>
      <div className="w-full h-1.5 bg-surface rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ${barColor}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
