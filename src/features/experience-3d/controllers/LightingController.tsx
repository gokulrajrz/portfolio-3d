'use client';

import { useFrame } from '@react-three/fiber';
import { useTheme } from 'next-themes';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { getTheme3DPalette } from '@/features/experience-3d/materials/ThemeMaterialManager';
import { useUniverseState } from '@/hooks/useUniverseState';

export function LightingController() {
  const { resolvedTheme } = useTheme();
  const { activeChapter } = useUniverseState();
  const palette = useMemo(() => getTheme3DPalette(resolvedTheme), [resolvedTheme]);

  const ambientRef = useRef<THREE.AmbientLight>(null);
  const keyRef = useRef<THREE.DirectionalLight>(null);
  const rimRef = useRef<THREE.PointLight>(null);
  const fillRef = useRef<THREE.PointLight>(null);

  const targetColors = useMemo(
    () => ({
      bg: new THREE.Color(palette.background),
      fog: new THREE.Color(palette.fogColor),
      key: new THREE.Color(palette.keyLightColor),
      rim: new THREE.Color(palette.rimLightColor),
      fill: new THREE.Color(palette.fillLightColor),
    }),
    [palette],
  );

  useFrame((state, delta) => {
    const step = Math.min(1, delta * 3.2);
    if (state.scene.background instanceof THREE.Color) {
      state.scene.background.lerp(targetColors.bg, step);
    } else {
      state.scene.background = targetColors.bg.clone();
    }

    if (state.scene.fog instanceof THREE.Fog) {
      state.scene.fog.color.lerp(targetColors.fog, step);
      state.scene.fog.near = THREE.MathUtils.lerp(state.scene.fog.near, palette.fogNear, step);
      state.scene.fog.far = THREE.MathUtils.lerp(state.scene.fog.far, palette.fogFar, step);
    }

    // Chapter 00 (Awakening) begins darker and opens smoothly by Chapter 01+
    const chapterLightScale = activeChapter === 0 ? 0.72 : activeChapter === 7 ? 0.85 : 1.0;

    if (ambientRef.current) {
      ambientRef.current.intensity = THREE.MathUtils.lerp(
        ambientRef.current.intensity,
        palette.ambientIntensity * chapterLightScale,
        step,
      );
    }
    if (keyRef.current) {
      keyRef.current.color.lerp(targetColors.key, step);
      keyRef.current.intensity = THREE.MathUtils.lerp(
        keyRef.current.intensity,
        palette.keyLightIntensity * chapterLightScale,
        step,
      );
    }
    if (rimRef.current) {
      rimRef.current.color.lerp(targetColors.rim, step);
      rimRef.current.intensity = THREE.MathUtils.lerp(
        rimRef.current.intensity,
        palette.rimLightIntensity,
        step,
      );
    }
    if (fillRef.current) {
      fillRef.current.color.lerp(targetColors.fill, step);
      fillRef.current.intensity = THREE.MathUtils.lerp(
        fillRef.current.intensity,
        palette.fillLightIntensity,
        step,
      );
    }
  });

  return (
    <>
      <color attach="background" args={[palette.background]} />
      <fog attach="fog" args={[palette.fogColor, palette.fogNear, palette.fogFar]} />
      <ambientLight ref={ambientRef} intensity={palette.ambientIntensity} />
      <directionalLight
        ref={keyRef}
        position={[6, 8, 6]}
        intensity={palette.keyLightIntensity}
        color={palette.keyLightColor}
      />
      <pointLight
        ref={rimRef}
        position={[-6, 3, -5]}
        intensity={palette.rimLightIntensity}
        distance={28}
        color={palette.rimLightColor}
      />
      <pointLight
        ref={fillRef}
        position={[4, -4, 5]}
        intensity={palette.fillLightIntensity}
        distance={24}
        color={palette.fillLightColor}
      />
    </>
  );
}
