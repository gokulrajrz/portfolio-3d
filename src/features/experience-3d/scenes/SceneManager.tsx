'use client';

import { useEffect } from 'react';
import { CHAPTERS } from '@/config/chapters';
import { CameraRig } from '@/features/experience-3d/cameras/CameraRig';
import { AssetManager } from '@/features/experience-3d/controllers/AssetManager';
import { LightingController } from '@/features/experience-3d/controllers/LightingController';
import { InteractionManager } from '@/features/experience-3d/interactions/InteractionManager';
import { AdaptiveQuality } from '@/features/experience-3d/performance/AdaptiveQuality';
import { ParticleField } from '@/features/experience-3d/scenes/ParticleField';
import { useUniverseState } from '@/hooks/useUniverseState';

export function SceneManager() {
  const { activeChapter } = useUniverseState();

  // Progressively prefetch active and next chapter GLB models
  useEffect(() => {
    const activeModel = CHAPTERS[activeChapter]?.modelPath;
    const nextModel = CHAPTERS[Math.min(CHAPTERS.length - 1, activeChapter + 1)]?.modelPath;
    const paths = [activeModel, nextModel].filter((p): p is string => Boolean(p));
    AssetManager.prefetch(paths);
  }, [activeChapter]);

  return (
    <>
      <AdaptiveQuality />
      <LightingController />
      <CameraRig />
      <InteractionManager />
      <ParticleField />
    </>
  );
}
