'use client';

import { useFrame, useThree } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { CHAPTERS } from '@/config/chapters';
import { SYSTEM_NODES } from '@/content/experience';
import { SKILLPASSPORT_DOMAIN_NODES } from '@/content/projects';
import { useUniverseState } from '@/hooks/useUniverseState';
import { useViewportTier } from '@/hooks/useViewportTier';
import { buildCameraSpline, interpolateFov } from '@/lib/three/splines';

export function CameraRig() {
  const { camera, pointer } = useThree();
  const tier = useViewportTier();
  const {
    activeChapter,
    scrollProgress,
    paused,
    reducedMotion,
    selectedSystemNodeId,
    selectedProductNodeId,
  } = useUniverseState();

  const { positionCurve, targetCurve } = useMemo(
    () => buildCameraSpline(CHAPTERS, tier),
    [tier],
  );

  const desiredPosition = useRef(new THREE.Vector3());
  const desiredTarget = useRef(new THREE.Vector3());
  const currentTarget = useRef(new THREE.Vector3(0, 0, 0));

  useFrame((_, delta) => {
    if (paused) return;

    const fallbackProgress = activeChapter / Math.max(1, CHAPTERS.length - 1);
    const t = THREE.MathUtils.clamp(scrollProgress || fallbackProgress, 0, 1);

    positionCurve.getPointAt(t, desiredPosition.current);
    targetCurve.getPointAt(t, desiredTarget.current);

    // Focus-lock override when inspecting a Systems Universe node or Product node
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

    // Subtle pointer parallax on desktop when reducedMotion is off
    if (!reducedMotion && tier === 'desktop') {
      desiredPosition.current.x += pointer.x * 0.45;
      desiredPosition.current.y += pointer.y * 0.25;
    }

    const damping = reducedMotion ? 1 : Math.min(1, delta * 3.8);
    camera.position.lerp(desiredPosition.current, damping);
    currentTarget.current.lerp(desiredTarget.current, damping);
    camera.lookAt(currentTarget.current);

    if (camera instanceof THREE.PerspectiveCamera) {
      const targetFov = interpolateFov(CHAPTERS, tier, t);
      if (Math.abs(camera.fov - targetFov) > 0.05) {
        camera.fov = THREE.MathUtils.lerp(camera.fov, targetFov, damping);
        camera.updateProjectionMatrix();
      }
    }
  });

  return null;
}
