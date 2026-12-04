'use client';

import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useRef } from 'react';
import { useUniverseState } from '@/hooks/useUniverseState';
import { useViewportTier } from '@/hooks/useViewportTier';

export function AdaptiveQuality() {
  const { setDpr, gl } = useThree();
  const tier = useViewportTier();
  const { setQualityTier, paused, reducedMotion } = useUniverseState();

  const frameTimes = useRef<number[]>([]);
  const elapsedSinceCheck = useRef(0);

  // Assign initial tier & DPR from viewport class
  useEffect(() => {
    if (tier === 'mobile') {
      setQualityTier('low');
      setDpr(Math.min(window.devicePixelRatio || 1, 1.25));
    } else if (tier === 'tablet') {
      setQualityTier('medium');
      setDpr(Math.min(window.devicePixelRatio || 1, 1.5));
    } else {
      setQualityTier('high');
      setDpr(Math.min(window.devicePixelRatio || 1, 2));
    }
  }, [tier, setDpr, setQualityTier]);

  // Suspend or resume frame loop when tab visibility changes
  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) {
        gl.setAnimationLoop(null);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, [gl]);

  useFrame((_, delta) => {
    if (paused || reducedMotion || document.hidden) return;
    frameTimes.current.push(delta);
    elapsedSinceCheck.current += delta;

    if (elapsedSinceCheck.current >= 2.5 && frameTimes.current.length > 20) {
      const avg =
        frameTimes.current.reduce((sum, item) => sum + item, 0) / frameTimes.current.length;
      if (avg > 0.028) {
        setQualityTier('low');
        setDpr(1);
      } else if (avg > 0.02 && tier === 'desktop') {
        setQualityTier('medium');
        setDpr(1.35);
      }
      frameTimes.current = [];
      elapsedSinceCheck.current = 0;
    }
  });

  return null;
}
