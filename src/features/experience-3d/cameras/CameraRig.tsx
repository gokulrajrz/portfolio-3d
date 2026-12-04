'use client';

import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { CHAPTERS } from '@/config/chapters';
import { SYSTEM_NODES } from '@/content/experience';
import { SKILLPASSPORT_DOMAIN_NODES } from '@/content/projects';
import { useUniverseState } from '@/hooks/useUniverseState';
import { useViewportTier } from '@/hooks/useViewportTier';
import { buildCameraSpline, interpolateFov } from '@/lib/three/splines';

export function CameraRig() {
  const tier = useViewportTier();
  const {
    activeChapter,
    scrollProgress,
    paused,
    reducedMotion,
    selectedSystemNodeId,
    selectedProductNodeId,
    zoomScale,
  } = useUniverseState();

  const { positionCurve, targetCurve } = useMemo(
    () => buildCameraSpline(CHAPTERS, tier),
    [tier],
  );

  const desiredPosition = useRef(new THREE.Vector3());
  const desiredTarget = useRef(new THREE.Vector3());
  const currentTarget = useRef(new THREE.Vector3(0, 0, 0));
  const offsetVec = useRef(new THREE.Vector3());

  useFrame((state, delta) => {
    if (paused) return;

    const fallbackProgress = activeChapter / Math.max(1, CHAPTERS.length - 1);
    const t = THREE.MathUtils.clamp(scrollProgress || fallbackProgress, 0, 1);

    positionCurve.getPointAt(t, desiredPosition.current);
    targetCurve.getPointAt(t, desiredTarget.current);

    if (activeChapter === 3 && selectedSystemNodeId) {
      const node = SYSTEM_NODES.find((n) => n.id === selectedSystemNodeId);
      if (node) {
        desiredTarget.current.set(...node.position);
        desiredPosition.current.set(
          node.position[0] * 0.75,
          node.position[1] + 0.9,
          node.position[2] + (tier === 'mobile' ? 5.2 : 4.2),
        );
      }
    } else if (activeChapter === 2 && selectedProductNodeId) {
      const pNode = SKILLPASSPORT_DOMAIN_NODES.find((n) => n.id === selectedProductNodeId);
      if (pNode) {
        desiredTarget.current.set(...pNode.position);
        desiredPosition.current.set(
          pNode.position[0] * 0.65,
          pNode.position[1] + 0.6,
          pNode.position[2] + (tier === 'mobile' ? 4.8 : 3.8),
        );
      }
    }

    if (zoomScale !== 1) {
      offsetVec.current
        .subVectors(desiredPosition.current, desiredTarget.current)
        .multiplyScalar(zoomScale);
      desiredPosition.current.copy(desiredTarget.current).add(offsetVec.current);
    }

    if (!reducedMotion && tier === 'desktop') {
      desiredPosition.current.x += state.pointer.x * 0.45;
      desiredPosition.current.y += state.pointer.y * 0.25;
    }

    const damping = reducedMotion ? 1 : Math.min(1, delta * 3.8);
    const cam = state.camera;
    cam.position.lerp(desiredPosition.current, damping);
    currentTarget.current.lerp(desiredTarget.current, damping);
    cam.lookAt(currentTarget.current);

    if (cam instanceof THREE.PerspectiveCamera) {
      const targetFov = interpolateFov(CHAPTERS, tier, t);
      if (Math.abs(cam.fov - targetFov) > 0.05) {
        cam.fov = THREE.MathUtils.lerp(cam.fov, targetFov, damping);
        cam.updateProjectionMatrix();
      }
    }
  });

  return null;
}
