import * as THREE from 'three';
import { THEME_3D_PALETTES, type Theme3DPalette } from '@/config/themes';

export function getTheme3DPalette(resolvedTheme: string | undefined): Theme3DPalette {
  return resolvedTheme === 'light' ? THEME_3D_PALETTES.light : THEME_3D_PALETTES.dark;
}

export function applyThemeToSceneMaterials(
  root: THREE.Object3D,
  palette: Theme3DPalette,
): void {
  const accentColor = new THREE.Color(palette.accentEmissive);
  const metalPrimary = new THREE.Color(palette.metalPrimary);
  const metalSecondary = new THREE.Color(palette.metalSecondary);

  root.traverse((child) => {
    if (!(child instanceof THREE.Mesh)) return;
    const materials = Array.isArray(child.material) ? child.material : [child.material];

    for (const mat of materials) {
      if (!(mat instanceof THREE.MeshStandardMaterial)) continue;
      const name = mat.name.toLowerCase();

      if (name.includes('emissive') || name.includes('conduit') || name.includes('accent')) {
        mat.emissive.copy(accentColor);
        mat.emissiveIntensity = palette.accentIntensity;
      } else if (name.includes('secondary') || name.includes('frame')) {
        mat.color.lerp(metalSecondary, 0.35);
      } else if (name.includes('metal') || name.includes('shell') || name.includes('core')) {
        mat.color.lerp(metalPrimary, 0.25);
      }
      mat.needsUpdate = true;
    }
  });
}
