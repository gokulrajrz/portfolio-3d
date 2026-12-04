'use client';

import dynamic from 'next/dynamic';
import { useSyncExternalStore } from 'react';
import { WebGLFallback } from '@/features/experience-3d/canvas/WebGLFallback';
import { useUniverseState } from '@/hooks/useUniverseState';

const UniverseCanvas = dynamic(
  () => import('@/features/experience-3d/canvas/UniverseCanvas').then((m) => m.UniverseCanvas),
  { ssr: false },
);

const emptySubscribe = () => () => {};

let cachedWebGLSupport: boolean | null = null;
function getClientWebGLSupport(): boolean {
  if (cachedWebGLSupport !== null) return cachedWebGLSupport;
  try {
    const canvas = document.createElement('canvas');
    cachedWebGLSupport = Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    cachedWebGLSupport = false;
  }
  return cachedWebGLSupport;
}

export function UniverseShell() {
  const { disable3D, webglUnavailable } = useUniverseState();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const supported = useSyncExternalStore(
    emptySubscribe,
    getClientWebGLSupport,
    () => false,
  );

  if (!mounted || disable3D || webglUnavailable || !supported) {
    return (
      <WebGLFallback
        reason={
          mounted && (!supported || webglUnavailable)
            ? 'WebGL unavailable — showing static architectural mode.'
            : undefined
        }
      />
    );
  }

  return <UniverseCanvas />;
}
