'use client';

import { useState, useCallback, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../lib/auth';
import { apiFetch } from '../../lib/api';
import { ArrowLeft, ArrowRight, Loader2, Sparkles } from 'lucide-react';
import posthog from 'posthog-js';

const PERSONALITY_TRAITS = [
  'Playful', 'Professional', 'Bold', 'Minimal', 'Luxurious',
  'Friendly', 'Edgy', 'Classic', 'Modern', 'Organic',
];

const INDUSTRIES = [
  'Technology', 'Healthcare', 'Finance', 'Education', 'E-commerce',
  'Food & Beverage', 'Fashion', 'Real Estate', 'Travel', 'Entertainment',
  'Fitness', 'Beauty', 'Automotive', 'Media', 'Non-profit',
  'SaaS', 'Consulting', 'Creative Agency', 'Architecture', 'Other',
];

const TOTAL_STEPS = 6;

export default function CreatePage() {
  const router = useRouter();
  const { user, session, signInWithGoogle } = useAuth();
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);

  // Form state
  const [businessName, setBusinessName] = useState('');
  const [needsNaming, setNeedsNaming] = useState(false);
  const [industry, setIndustry] = useState('');
  const [customIndustry, setCustomIndustry] = useState('');
  const [targetAudience, setTargetAudience] = useState('');
  const [traits, setTraits] = useState<string[]>([]);
  const [additionalNotes, setAdditionalNotes] = useState('');

  const toggleTrait = (trait: string) => {
    setTraits(prev =>
      prev.includes(trait)
        ? prev.filter(t => t !== trait)
        : [...prev, trait]
    );
  };

  const canAdvance = useCallback(() => {
    switch (step) {
      case 1: return needsNaming || businessName.trim().length > 0;
      case 2: return industry.length > 0 || customIndustry.trim().length > 0;
      case 3: return targetAudience.trim().length > 0;
      case 4: return traits.length > 0;
      case 5: return true; // inspiration images optional
      case 6: return true; // additional notes optional
      default: return false;
    }
  }, [step, businessName, needsNaming, industry, customIndustry, targetAudience, traits]);

  const handleNext = useCallback(() => {
    if (step < TOTAL_STEPS && canAdvance()) {
      setStep(s => s + 1);
    }
  }, [step, canAdvance]);

  const handleBack = useCallback(() => {
    if (step > 1) setStep(s => s - 1);
  }, [step]);

  // Keyboard enter to advance
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Enter' && !e.shiftKey && canAdvance()) {
        e.preventDefault();
        if (step < TOTAL_STEPS) {
          handleNext();
        }
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [step, canAdvance, handleNext]);

  const handleSubmit = async () => {
    if (!user || !session) {
      signInWithGoogle();
      return;
    }

    setSubmitting(true);
    try {
      const finalIndustry = industry === 'Other' ? customIndustry : industry;
      const project = await apiFetch('/api/projects', {
        method: 'POST',
        token: session.access_token,
        body: JSON.stringify({
          brief: {
            business_name: needsNaming ? null : businessName,
            needs_naming: needsNaming,
            industry: finalIndustry,
            target_audience: targetAudience,
            personality_traits: traits,
            inspiration_urls: [],
            additional_notes: additionalNotes || null,
          },
        }),
      });

      posthog.capture('project_created', { industry: finalIndustry, needs_naming: needsNaming });
      router.push(`/projects/${project.id}`);
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Failed to create project');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-cream flex flex-col">
      {/* Progress dots */}
      <div className="fixed top-6 left-1/2 -translate-x-1/2 flex gap-2 z-50">
        {Array.from({ length: TOTAL_STEPS }, (_, i) => (
          <div
            key={i}
            className={`w-2 h-2 rounded-full transition-colors ${
              i + 1 === step ? 'bg-accent' : i + 1 < step ? 'bg-accent/40' : 'bg-border'
            }`}
          />
        ))}
      </div>

      {/* Step content */}
      <div className="flex-1 flex items-center justify-center px-6">
        <div className="w-full max-w-lg">
          {/* Step 1: Business Name */}
          {step === 1 && (
            <div className="animate-in fade-in">
              <h1 className="text-3xl font-bold mb-2">What&apos;s your business called?</h1>
              <p className="text-muted text-sm mb-8">Or we can help you name it.</p>

              {!needsNaming && (
                <input
                  type="text"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="Enter your business name"
                  autoFocus
                  className="w-full px-4 py-3 text-lg border border-border rounded-xl bg-white focus:outline-none focus:border-accent transition-colors"
                />
              )}

              <label className="mt-4 flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={needsNaming}
                  onChange={(e) => setNeedsNaming(e.target.checked)}
                  className="w-4 h-4 rounded accent-accent"
                />
                <span className="text-sm text-muted">Help me name it</span>
              </label>
            </div>
          )}

          {/* Step 2: Industry */}
          {step === 2 && (
            <div className="animate-in fade-in">
              <h1 className="text-3xl font-bold mb-2">What industry are you in?</h1>
              <p className="text-muted text-sm mb-8">Select one or type your own.</p>

              <div className="flex flex-wrap gap-2 mb-4">
                {INDUSTRIES.map(ind => (
                  <button
                    key={ind}
                    onClick={() => { setIndustry(ind); setCustomIndustry(''); }}
                    className={`px-3 py-1.5 text-sm rounded-lg border transition-colors cursor-pointer ${
                      industry === ind
                        ? 'bg-accent text-white border-accent'
                        : 'bg-white border-border hover:border-accent/40'
                    }`}
                  >
                    {ind}
                  </button>
                ))}
              </div>

              {industry === 'Other' && (
                <input
                  type="text"
                  value={customIndustry}
                  onChange={(e) => setCustomIndustry(e.target.value)}
                  placeholder="Type your industry"
                  autoFocus
                  className="w-full px-4 py-3 text-lg border border-border rounded-xl bg-white focus:outline-none focus:border-accent transition-colors"
                />
              )}
            </div>
          )}

          {/* Step 3: Target Audience */}
          {step === 3 && (
            <div className="animate-in fade-in">
              <h1 className="text-3xl font-bold mb-2">Who&apos;s your target audience?</h1>
              <p className="text-muted text-sm mb-8">Describe who you&apos;re building for.</p>

              <textarea
                value={targetAudience}
                onChange={(e) => setTargetAudience(e.target.value)}
                placeholder="e.g. Young professionals aged 25-35 who care about sustainability and want premium products at fair prices."
                autoFocus
                rows={4}
                className="w-full px-4 py-3 text-base border border-border rounded-xl bg-white focus:outline-none focus:border-accent transition-colors resize-none"
              />
            </div>
          )}

          {/* Step 4: Personality Traits */}
          {step === 4 && (
            <div className="animate-in fade-in">
              <h1 className="text-3xl font-bold mb-2">How should your brand feel?</h1>
              <p className="text-muted text-sm mb-8">Pick at least one. You can select multiple.</p>

              <div className="flex flex-wrap gap-2">
                {PERSONALITY_TRAITS.map(trait => (
                  <button
                    key={trait}
                    onClick={() => toggleTrait(trait)}
                    className={`px-4 py-2 text-sm rounded-xl border transition-colors cursor-pointer ${
                      traits.includes(trait)
                        ? 'bg-accent text-white border-accent'
                        : 'bg-white border-border hover:border-accent/40'
                    }`}
                  >
                    {trait}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 5: Inspiration (simplified — no file upload for now) */}
          {step === 5 && (
            <div className="animate-in fade-in">
              <h1 className="text-3xl font-bold mb-2">Any inspiration?</h1>
              <p className="text-muted text-sm mb-8">
                Paste URLs of brands or designs you admire. Optional.
              </p>

              <textarea
                placeholder="e.g. https://stripe.com, https://linear.app — I love their clean, minimal aesthetic."
                rows={4}
                className="w-full px-4 py-3 text-base border border-border rounded-xl bg-white focus:outline-none focus:border-accent transition-colors resize-none"
              />
            </div>
          )}

          {/* Step 6: Additional Notes */}
          {step === 6 && (
            <div className="animate-in fade-in">
              <h1 className="text-3xl font-bold mb-2">Anything else?</h1>
              <p className="text-muted text-sm mb-8">
                Any specific requirements, colors to avoid, competitors to differentiate from, etc.
              </p>

              <textarea
                value={additionalNotes}
                onChange={(e) => setAdditionalNotes(e.target.value)}
                placeholder="Optional — add any additional context here."
                rows={4}
                className="w-full px-4 py-3 text-base border border-border rounded-xl bg-white focus:outline-none focus:border-accent transition-colors resize-none"
              />
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-cream/80 backdrop-blur-sm border-t border-border">
        <div className="max-w-lg mx-auto px-6 py-4 flex items-center justify-between">
          <button
            onClick={handleBack}
            disabled={step === 1}
            className="flex items-center gap-1 text-sm text-muted hover:text-ink transition-colors disabled:opacity-30 cursor-pointer disabled:cursor-default"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>

          {step < TOTAL_STEPS ? (
            <button
              onClick={handleNext}
              disabled={!canAdvance()}
              className="flex items-center gap-1 px-5 py-2 bg-accent text-white text-sm font-medium rounded-lg hover:bg-accent/90 transition-colors disabled:opacity-30 cursor-pointer disabled:cursor-default"
            >
              Next
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={submitting}
              className="flex items-center gap-2 px-6 py-2 bg-accent text-white text-sm font-medium rounded-lg hover:bg-accent/90 transition-colors disabled:opacity-50 cursor-pointer"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Creating...
                </>
              ) : (
                <>
                  Create brand
                  <Sparkles className="w-4 h-4" />
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
