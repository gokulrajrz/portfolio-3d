'use client';

import { useFrame, useThree } from '@react-three/fiber';
import { useTheme } from 'next-themes';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { getTheme3DPalette } from '@/features/experience-3d/materials/ThemeMaterialManager';
import { useUniverseState } from '@/hooks/useUniverseState';

export function ParticleField() {
  const { resolvedTheme } = useTheme();
  const palette = useMemo(() => getTheme3DPalette(resolvedTheme), [resolvedTheme]);
  const { qualityTier, activeChapter, paused, reducedMotion } = useUniverseState();
  const { pointer } = useThree();

  const count = qualityTier === 'high' ? 2800 : qualityTier === 'medium' ? 1400 : 700;
  const pointsRef = useRef<THREE.Points>(null);

  const { scattered, converged } = useMemo(() => {
    const posA = new Float32Array(count * 3);
    const posB = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const i3 = i * 3;
      const rA = 4.5 + ((i * 37) % 100) * 0.09;
      const thetaA = i * 2.39996;
      const phiA = Math.acos(1 - (2 * (i + 0.5)) / count);

      posA[i3] = rA * Math.sin(phiA) * Math.cos(thetaA);
      posA[i3 + 1] = rA * Math.sin(phiA) * Math.sin(thetaA) * 0.7;
      posA[i3 + 2] = rA * Math.cos(phiA);

      const rB = 1.65 + ((i * 19) % 40) * 0.04;
      posB[i3] = rB * Math.sin(phiA) * Math.cos(thetaA);
      posB[i3 + 1] = rB * Math.sin(phiA) * Math.sin(thetaA);
      posB[i3 + 2] = rB * Math.cos(phiA);
    }
    return { scattered: posA, converged: posB };
  }, [count]);

  const geometry = useMemo(() => {
    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.BufferAttribute(new Float32Array(scattered), 3));
    return geom;
  }, [scattered]);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useFrame((state, delta) => {
    if (!pointsRef.current || paused) return;
    const attr = geometry.getAttribute('position') as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;

    // Converge toward core during 00/01/07, disperse subtly in middle exploration chapters
    const targetWeight = activeChapter === 0 || activeChapter === 7 ? 0.85 : activeChapter === 6 ? 0.55 : 0.2;
    const speed = reducedMotion ? 1 : Math.min(1, delta * 2.2);

    for (let i = 0; i < count; i += 1) {
      const i3 = i * 3;
      const tx = THREE.MathUtils.lerp(scattered[i3], converged[i3], targetWeight);
      const ty = THREE.MathUtils.lerp(scattered[i3 + 1], converged[i3 + 1], targetWeight);
      const tz = THREE.MathUtils.lerp(scattered[i3 + 2], converged[i3 + 2], targetWeight);

      arr[i3] = THREE.MathUtils.lerp(arr[i3], tx + pointer.x * 0.18, speed);
      arr[i3 + 1] = THREE.MathUtils.lerp(arr[i3 + 1], ty + pointer.y * 0.18, speed);
      arr[i3 + 2] = THREE.MathUtils.lerp(arr[i3 + 2], tz, speed);
    }
    attr.needsUpdate = true;

    if (!reducedMotion) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.035;
    }
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        color={palette.particleColor}
        size={qualityTier === 'low' ? 0.045 : 0.035}
        sizeAttenuation
        transparent
        opacity={0.72}
        depthWrite={false}
      />
    </points>
  );
}
