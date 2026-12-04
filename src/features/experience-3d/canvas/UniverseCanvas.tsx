'use client';

import { Canvas } from '@react-three/fiber';
import { useCallback } from 'react';
import * as THREE from 'three';
import { SceneManager } from '@/features/experience-3d/scenes/SceneManager';
import { useUniverseState } from '@/hooks/useUniverseState';

export function UniverseCanvas() {
  const { paused, reducedMotion, setWebglUnavailable } = useUniverseState();

  const handleCreated = useCallback(
    ({ gl }: { gl: THREE.WebGLRenderer }) => {
      const dom = gl.domElement;
      const onLost = (event: Event) => {
        event.preventDefault();
        setWebglUnavailable(true);
      };
      const onRestored = () => {
        setWebglUnavailable(false);
      };
      dom.addEventListener('webglcontextlost', onLost);
      dom.addEventListener('webglcontextrestored', onRestored);
    },
    [setWebglUnavailable],
  );

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-auto"
    >
      <Canvas
        dpr={[1, 2]}
        frameloop={paused && reducedMotion ? 'demand' : 'always'}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.05,
        }}
        camera={{ position: [0, 0.6, 8.2], fov: 42, near: 0.1, far: 140 }}
        onCreated={handleCreated}
      >
        <SceneManager />
      </Canvas>
    </div>
  );
}
