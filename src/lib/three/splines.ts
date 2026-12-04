import * as THREE from 'three';
import type { ChapterConfig, ViewportTier } from '@/types/universe';

export function buildCameraSpline(
  chapters: ChapterConfig[],
  tier: ViewportTier,
): { positionCurve: THREE.CatmullRomCurve3; targetCurve: THREE.CatmullRomCurve3 } {
  const positions = chapters.map((c) => {
    const [x, y, z] = c.camera[tier].position;
    return new THREE.Vector3(x, y, z);
  });
  const targets = chapters.map((c) => {
    const [x, y, z] = c.camera[tier].target;
    return new THREE.Vector3(x, y, z);
  });

  return {
    positionCurve: new THREE.CatmullRomCurve3(positions, false, 'catmullrom', 0.35),
    targetCurve: new THREE.CatmullRomCurve3(targets, false, 'catmullrom', 0.35),
  };
}

export function interpolateFov(
  chapters: ChapterConfig[],
  tier: ViewportTier,
  normalizedProgress: number,
): number {
  const clamped = Math.min(1, Math.max(0, normalizedProgress));
  const scaled = clamped * (chapters.length - 1);
  const low = Math.floor(scaled);
  const high = Math.min(chapters.length - 1, low + 1);
  const t = scaled - low;
  const f0 = chapters[low].camera[tier].fov;
  const f1 = chapters[high].camera[tier].fov;
  return f0 + (f1 - f0) * t;
}
