import * as THREE from 'three';

export interface ExplodedPartBinding {
  object: THREE.Object3D;
  restPosition: THREE.Vector3;
  explodeOffset: THREE.Vector3;
}

export function applyExplodedFactor(
  bindings: ExplodedPartBinding[],
  factor: number,
): void {
  const t = THREE.MathUtils.clamp(factor, 0, 1);
  for (const part of bindings) {
    part.object.position.copy(part.restPosition).addScaledVector(part.explodeOffset, t);
  }
}

export function applyMorphWeights(
  mesh: THREE.Mesh,
  weights: number[],
): void {
  if (!mesh.morphTargetInfluences) return;
  for (let i = 0; i < mesh.morphTargetInfluences.length; i += 1) {
    mesh.morphTargetInfluences[i] = weights[i] ?? 0;
  }
}
