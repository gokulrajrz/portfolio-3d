'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { CHAPTERS } from '@/config/chapters';
import { useOsReducedMotion } from '@/hooks/useReducedMotionPreference';
import type { ChapterId, ChapterIndex, QualityTier } from '@/types/universe';

interface UniverseContextValue {
  activeChapter: ChapterIndex;
  activeChapterId: ChapterId;
  setActiveChapter: (index: ChapterIndex) => void;
  goToChapter: (index: ChapterIndex) => void;
  goPrevChapter: () => void;
  goNextChapter: () => void;
  replayTrigger: number;
  replayChapter: () => void;
  introSkipped: boolean;
  skipIntro: () => void;
  paused: boolean;
  togglePaused: () => void;
  reducedMotion: boolean;
  manualReducedMotion: boolean | null;
  toggleReducedMotion: () => void;
  disable3D: boolean;
  toggleDisable3D: () => void;
  webglUnavailable: boolean;
  setWebglUnavailable: (unavailable: boolean) => void;
  qualityTier: QualityTier;
  setQualityTier: (tier: QualityTier) => void;
  selectedCorePartId: string | null;
  setSelectedCorePartId: (id: string | null) => void;
  selectedProductNodeId: string | null;
  setSelectedProductNodeId: (id: string | null) => void;
  selectedSystemNodeId: string | null;
  setSelectedSystemNodeId: (id: string | null) => void;
  selectedIntelligenceId: string | null;
  setSelectedIntelligenceId: (id: string | null) => void;
  selectedTunnelStageId: string | null;
  setSelectedTunnelStageId: (id: string | null) => void;
  activeCaseStudySlug: string | null;
  setActiveCaseStudySlug: (slug: string | null) => void;
  visitedChapters: ChapterIndex[];
  scrollProgress: number;
  setScrollProgress: (progress: number) => void;
  zoomScale: number;
  zoomIn: () => void;
  zoomOut: () => void;
  resetZoom: () => void;
}

const UniverseContext = createContext<UniverseContextValue | null>(null);

export function UniverseProvider({ children }: { children: ReactNode }) {
  const osReducedMotion = useOsReducedMotion();
  const [activeChapter, setActiveChapterState] = useState<ChapterIndex>(0);
  const [visitedChapters, setVisitedChapters] = useState<ChapterIndex[]>([0]);
  const [replayTrigger, setReplayTrigger] = useState(0);
  const [introSkipped, setIntroSkipped] = useState(false);
  const [paused, setPaused] = useState(false);
  const [manualReducedMotion, setManualReducedMotion] = useState<boolean | null>(null);
  const [disable3D, setDisable3D] = useState(false);
  const [webglUnavailable, setWebglUnavailable] = useState(false);
  const [qualityTier, setQualityTier] = useState<QualityTier>('high');
  const [selectedCorePartId, setSelectedCorePartId] = useState<string | null>(null);
  const [selectedProductNodeId, setSelectedProductNodeId] = useState<string | null>(null);
  const [selectedSystemNodeId, setSelectedSystemNodeId] = useState<string | null>(null);
  const [selectedIntelligenceId, setSelectedIntelligenceId] = useState<string | null>(null);
  const [selectedTunnelStageId, setSelectedTunnelStageId] = useState<string | null>(null);
  const [activeCaseStudySlug, setActiveCaseStudySlug] = useState<string | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [zoomScale, setZoomScale] = useState(1);

  const reducedMotion = manualReducedMotion ?? osReducedMotion;

  const zoomIn = useCallback(() => {
    setZoomScale((z) => Math.max(0.65, Number((z - 0.12).toFixed(2))));
  }, []);

  const zoomOut = useCallback(() => {
    setZoomScale((z) => Math.min(1.45, Number((z + 0.12).toFixed(2))));
  }, []);

  const resetZoom = useCallback(() => {
    setZoomScale(1);
  }, []);

  const setActiveChapter = useCallback((index: ChapterIndex) => {
    setActiveChapterState(index);
    setVisitedChapters((prev) => (prev.includes(index) ? prev : [...prev, index]));
  }, []);

  const goToChapter = useCallback(
    (index: ChapterIndex) => {
      setActiveChapter(index);
      const chapter = CHAPTERS[index];
      if (!chapter) return;
      const el = document.getElementById(chapter.anchor);
      if (el) {
        el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
      }
    },
    [reducedMotion, setActiveChapter],
  );

  const goPrevChapter = useCallback(() => {
    const prev = Math.max(0, activeChapter - 1) as ChapterIndex;
    goToChapter(prev);
  }, [activeChapter, goToChapter]);

  const goNextChapter = useCallback(() => {
    const next = Math.min(CHAPTERS.length - 1, activeChapter + 1) as ChapterIndex;
    goToChapter(next);
  }, [activeChapter, goToChapter]);

  const replayChapter = useCallback(() => {
    setPaused(false);
    if (activeChapter === 0) {
      setIntroSkipped(false);
    }
    setReplayTrigger((n) => n + 1);
  }, [activeChapter]);

  const skipIntro = useCallback(() => {
    setIntroSkipped(true);
    goToChapter(1);
  }, [goToChapter]);

  const togglePaused = useCallback(() => setPaused((p) => !p), []);

  const toggleReducedMotion = useCallback(() => {
    setManualReducedMotion((prev) => {
      const current = prev ?? osReducedMotion;
      return !current;
    });
  }, [osReducedMotion]);

  const toggleDisable3D = useCallback(() => setDisable3D((d) => !d), []);

  // Support direct hash deep-links on initial mount (e.g., /#chapter-03)
  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (!hash) return;
    const match = CHAPTERS.find((c) => c.anchor === hash || c.id === hash);
    if (!match) return;
    const frameId = requestAnimationFrame(() => {
      setActiveChapter(match.index);
      const el = document.getElementById(match.anchor);
      el?.scrollIntoView({ behavior: 'auto', block: 'start' });
    });
    return () => cancelAnimationFrame(frameId);
  }, [setActiveChapter]);

  // Escape closes active inspector modals/selections
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveCaseStudySlug(null);
        setSelectedCorePartId(null);
        setSelectedProductNodeId(null);
        setSelectedSystemNodeId(null);
        setSelectedIntelligenceId(null);
        setSelectedTunnelStageId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const value = useMemo<UniverseContextValue>(
    () => ({
      activeChapter,
      activeChapterId: CHAPTERS[activeChapter].id,
      setActiveChapter,
      goToChapter,
      goPrevChapter,
      goNextChapter,
      replayTrigger,
      replayChapter,
      introSkipped,
      skipIntro,
      paused,
      togglePaused,
      reducedMotion,
      manualReducedMotion,
      toggleReducedMotion,
      disable3D,
      toggleDisable3D,
      webglUnavailable,
      setWebglUnavailable,
      qualityTier,
      setQualityTier,
      selectedCorePartId,
      setSelectedCorePartId,
      selectedProductNodeId,
      setSelectedProductNodeId,
      selectedSystemNodeId,
      setSelectedSystemNodeId,
      selectedIntelligenceId,
      setSelectedIntelligenceId,
      selectedTunnelStageId,
      setSelectedTunnelStageId,
      activeCaseStudySlug,
      setActiveCaseStudySlug,
      visitedChapters,
      scrollProgress,
      setScrollProgress,
      zoomScale,
      zoomIn,
      zoomOut,
      resetZoom,
    }),
    [
      activeChapter,
      setActiveChapter,
      goToChapter,
      goPrevChapter,
      goNextChapter,
      replayTrigger,
      replayChapter,
      introSkipped,
      skipIntro,
      paused,
      togglePaused,
      reducedMotion,
      manualReducedMotion,
      toggleReducedMotion,
      disable3D,
      toggleDisable3D,
      webglUnavailable,
      qualityTier,
      selectedCorePartId,
      selectedProductNodeId,
      selectedSystemNodeId,
      selectedIntelligenceId,
      selectedTunnelStageId,
      activeCaseStudySlug,
      visitedChapters,
      scrollProgress,
      zoomScale,
      zoomIn,
      zoomOut,
      resetZoom,
    ],
  );

  return <UniverseContext.Provider value={value}>{children}</UniverseContext.Provider>;
}

export function useUniverseState(): UniverseContextValue {
  const ctx = useContext(UniverseContext);
  if (!ctx) {
    throw new Error('useUniverseState must be used within UniverseProvider');
  }
  return ctx;
}
