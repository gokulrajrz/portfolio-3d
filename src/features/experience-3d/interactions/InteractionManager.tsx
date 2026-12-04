'use client';

import { OrbitControls } from '@react-three/drei';
import { useUniverseState } from '@/hooks/useUniverseState';
import { useViewportTier } from '@/hooks/useViewportTier';

export function InteractionManager() {
  const { activeChapter, paused, reducedMotion } = useUniverseState();
  const tier = useViewportTier();

  // Enable orbit/drag inspection on interactive explorer chapters (01 Core, 02 Products, 03 Systems, 06 Evolution)
  const allowOrbit = activeChapter === 1 || activeChapter === 2 || activeChapter === 3 || activeChapter === 6;

  return (
    <OrbitControls
      enabled={allowOrbit && !paused}
      enableZoom={false}
      enablePan={false}
      enableDamping={!reducedMotion}
      dampingFactor={0.07}
      rotateSpeed={tier === 'mobile' ? 0.55 : 0.7}
      minPolarAngle={Math.PI * 0.22}
      maxPolarAngle={Math.PI * 0.78}
    />
  );
}
