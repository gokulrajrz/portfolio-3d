'use client';

import { X } from 'lucide-react';
import { CASE_STUDIES } from '@/content/projects';
import { CaseStudyViewer } from '@/features/projects/CaseStudyViewer';
import { useUniverseState } from '@/hooks/useUniverseState';

export function CaseStudyDrawer() {
  const { activeCaseStudySlug, setActiveCaseStudySlug } = useUniverseState();
  if (!activeCaseStudySlug) return null;

  const study = CASE_STUDIES.find((item) => item.slug === activeCaseStudySlug);
  if (!study) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${study.title} case study`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
    >
      <div className="relative max-h-[88vh] w-full max-w-5xl overflow-y-auto rounded-2xl">
        <button
          type="button"
          onClick={() => setActiveCaseStudySlug(null)}
          aria-label="Close case study"
          className="sticky top-3 float-right mr-3 mt-3 z-10 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-strong)] p-2 text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
        <CaseStudyViewer study={study} />
      </div>
    </div>
  );
}
