'use client';

import { useState } from 'react';
import { useAuth } from '../lib/auth';
import { Mail, Check, Loader2 } from 'lucide-react';
import posthog from 'posthog-js';

const API_URL = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000').replace(/\/+$/, '');

export default function LimitReached() {
  const { session } = useAuth();
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email || submitting) return;

    setSubmitting(true);
    setError(null);

    try {
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
      };
      if (session?.access_token) {
        headers.Authorization = `Bearer ${session.access_token}`;
      }

      const res = await fetch(`${API_URL}/api/waitlist`, {
        method: 'POST',
        headers,
        body: JSON.stringify({ email }),
      });

      if (!res.ok) throw new Error('Failed to submit');

      setSubmitted(true);
      posthog.capture('waitlist_signup', { email });
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  if (typeof window !== 'undefined') {
    posthog.capture('limit_hit');
  }

  return (
    <div className="text-center py-10 px-6 border border-border rounded-xl bg-white max-w-md mx-auto">
      <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center mx-auto mb-4">
        <Mail className="w-5 h-5 text-red-500" strokeWidth={1.5} />
      </div>

      <h3 className="text-lg font-bold mb-2">
        You&apos;ve used all 3 free brand projects this month
      </h3>
      <p className="text-sm text-muted mb-6">
        We&apos;re working on paid plans with higher limits. Leave your email to get notified when they launch.
      </p>

      {submitted ? (
        <div className="inline-flex items-center gap-2 text-sm text-green-600 font-medium">
          <Check className="w-4 h-4" strokeWidth={2} />
          You&apos;re on the list!
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex gap-2 max-w-xs mx-auto">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@email.com"
            required
            className="flex-1 px-3 py-2 text-sm border border-border rounded-lg bg-cream focus:outline-none focus:border-accent/40 transition-colors"
          />
          <button
            type="submit"
            disabled={submitting}
            className="px-4 py-2 bg-accent text-white text-sm font-medium rounded-lg hover:bg-accent/80 transition-colors disabled:opacity-50 cursor-pointer"
          >
            {submitting ? (
              <Loader2 className="w-4 h-4 animate-spin" strokeWidth={1.5} />
            ) : (
              'Notify me'
            )}
          </button>
        </form>
      )}

      {error && <p className="mt-3 text-xs text-red-500">{error}</p>}
    </div>
  );
}
