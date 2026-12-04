'use client';

import {
  ChevronLeft,
  ChevronRight,
  EyeOff,
  FastForward,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { CHAPTERS } from '@/config/chapters';
import { useUniverseState } from '@/hooks/useUniverseState';

export function UniverseControlsBar() {
  const {
    activeChapter,
    goToChapter,
    goPrevChapter,
    goNextChapter,
    replayChapter,
    skipIntro,
    paused,
    togglePaused,
    reducedMotion,
    toggleReducedMotion,
    disable3D,
    toggleDisable3D,
    visitedChapters,
    zoomScale,
    zoomIn,
    zoomOut,
  } = useUniverseState();

  const current = CHAPTERS[activeChapter];

  return (
    <aside
      aria-label="Universe navigation and playback controls"
      className="fixed bottom-3 inset-x-3 z-40 mx-auto max-w-6xl"
    >
      <div className="glass-panel rounded-2xl px-3 py-2.5 md:px-4 flex flex-col gap-2 shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrevChapter}
              disabled={activeChapter === 0}
              aria-label="Previous chapter"
              className="rounded-lg border border-[var(--border-subtle)] p-1.5 text-[var(--text-primary)] disabled:opacity-40 hover:border-[var(--accent-primary)]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>

            <span className="font-mono text-xs text-[var(--text-primary)]">
              <span className="text-[var(--accent-primary)]">{current.code}</span>{' '}
              <span className="hidden sm:inline">{current.title}</span>
            </span>

            <button
              type="button"
              onClick={goNextChapter}
              disabled={activeChapter === CHAPTERS.length - 1}
              aria-label="Next chapter"
              className="rounded-lg border border-[var(--border-subtle)] p-1.5 text-[var(--text-primary)] disabled:opacity-40 hover:border-[var(--accent-primary)]"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <span className="hidden lg:inline font-mono text-[11px] text-[var(--text-secondary)] pl-2">
              Explored {visitedChapters.length}/{CHAPTERS.length}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {activeChapter === 0 && (
              <button
                type="button"
                onClick={skipIntro}
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--accent-primary)]/40 bg-[var(--accent-glow)] px-2.5 py-1 text-xs font-medium text-[var(--accent-primary)] hover:opacity-90"
              >
                <FastForward className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Skip Intro</span>
              </button>
            )}

            <button
              type="button"
              onClick={togglePaused}
              aria-pressed={paused}
              className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] px-2.5 py-1 text-xs text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
            >
              {paused ? (
                <Play className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
              ) : (
                <Pause className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
              )}
              <span>{paused ? 'Resume' : 'Pause'}</span>
            </button>

            <button
              type="button"
              onClick={replayChapter}
              className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] px-2.5 py-1 text-xs text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Replay</span>
            </button>

            <button
              type="button"
              onClick={zoomIn}
              disabled={disable3D || zoomScale <= 0.65}
              aria-label="Zoom in 3D view"
              className="rounded-lg border border-[var(--border-subtle)] p-1.5 text-[var(--text-primary)] disabled:opacity-40 hover:border-[var(--accent-primary)]"
            >
              <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={zoomOut}
              disabled={disable3D || zoomScale >= 1.45}
              aria-label="Zoom out 3D view"
              className="rounded-lg border border-[var(--border-subtle)] p-1.5 text-[var(--text-primary)] disabled:opacity-40 hover:border-[var(--accent-primary)]"
            >
              <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={toggleReducedMotion}
              aria-pressed={reducedMotion}
              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs ${
                reducedMotion
                  ? 'border-[var(--accent-primary)] bg-[var(--accent-glow)] text-[var(--accent-primary)]'
                  : 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden md:inline">Reduced Motion</span>
            </button>

            <button
              type="button"
              onClick={toggleDisable3D}
              aria-pressed={disable3D}
              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs ${
                disable3D
                  ? 'border-[var(--accent-primary)] bg-[var(--accent-glow)] text-[var(--accent-primary)]'
                  : 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{disable3D ? 'Enable 3D' : 'Disable 3D'}</span>
            </button>
          </div>
        </div>

        <nav aria-label="Direct chapter navigation" className="flex items-center gap-1 overflow-x-auto pb-0.5">
          {CHAPTERS.map((chapter) => {
            const isCurrent = chapter.index === activeChapter;
            return (
              <button
                key={chapter.id}
                type="button"
                onClick={() => goToChapter(chapter.index)}
                aria-current={isCurrent ? 'step' : undefined}
                className={`shrink-0 rounded-md px-2 py-1 font-mono text-[11px] transition-colors ${
                  isCurrent
                    ? 'bg-[var(--accent-primary)] text-slate-950 font-semibold'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--accent-glow)] hover:text-[var(--text-primary)]'
                }`}
              >
                {chapter.code} <span className="hidden md:inline">{chapter.title.replace('THE ', '')}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
