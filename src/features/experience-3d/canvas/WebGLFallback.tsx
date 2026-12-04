'use client';

import Image from 'next/image';
import { CHAPTERS } from '@/config/chapters';
import { useUniverseState } from '@/hooks/useUniverseState';

export function WebGLFallback({ reason }: { reason?: string }) {
  const { activeChapter, disable3D, toggleDisable3D } = useUniverseState();
  const chapter = CHAPTERS[activeChapter];

  return (
    <div
      aria-label="Static architectural fallback view"
      className="fixed inset-0 -z-10 flex items-center justify-center overflow-hidden bg-[var(--bg-universe)]"
    >
      <Image
        src={chapter.fallbackImage}
        alt={`${chapter.title} architectural fallback`}
        fill
        unoptimized
        priority
        className="object-cover opacity-75 transition-opacity duration-500"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[var(--bg-universe)]/55 via-transparent to-[var(--bg-universe)]/85" />
      {reason && !disable3D && (
        <div className="pointer-events-auto absolute top-20 right-4 rounded-xl glass-panel px-3 py-2 text-xs text-[var(--text-secondary)]">
          <span>{reason}</span>
          <button
            type="button"
            onClick={toggleDisable3D}
            className="ml-2 font-mono text-[var(--accent-primary)] underline"
          >
            Static Mode
          </button>
        </div>
      )}
    </div>
  );
}
