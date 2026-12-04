'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import { WebGLFallback } from '@/features/experience-3d/canvas/WebGLFallback';
import { useUniverseState } from '@/hooks/useUniverseState';

const UniverseCanvas = dynamic(
  () => import('@/features/experience-3d/canvas/UniverseCanvas').then((m) => m.UniverseCanvas),
  { ssr: false },
);

function detectWebGLSupport(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

export function UniverseShell() {
  const { disable3D, webglUnavailable, setWebglUnavailable } = useUniverseState();
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const supported = detectWebGLSupport();
    if (!supported) {
      setWebglUnavailable(true);
    }
    setChecked(true);
  }, [setWebglUnavailable]);

  if (!checked || disable3D || webglUnavailable) {
    return (
      <WebGLFallback
        reason={webglUnavailable ? 'WebGL unavailable — showing static architectural mode.' : undefined}
      />
    );
  }

  return <UniverseCanvas />;
}
