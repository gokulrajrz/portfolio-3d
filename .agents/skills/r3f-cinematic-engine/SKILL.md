---
name: r3f-cinematic-engine
description: >-
  Implements the persistent Three.js, React Three Fiber v9, Drei, and GSAP
  ScrollTrigger 3D engine for Project: Engineering Universe. Use when building
  the Canvas, camera splines, holographic 3D UI, shape-key/shader morphing,
  theme-aware materials, adaptive quality, or WebGL fallbacks.
---

# R3F Cinematic Engine Runbook

Reference: [ARCHITECTURE.md](../../../docs/ARCHITECTURE.md), [PERFORMANCE.md](../../../docs/PERFORMANCE.md)

## Non-Negotiable Architecture Rules
1. **Single Persistent Canvas:** Mount `UniverseCanvas` once in the root experience shell. Never unmount/recreate it between chapters.
2. **Native Scroll Only:** Bind GSAP `ScrollTrigger` to native vertical scroll containers. Never call `preventDefault()` on wheel events.
3. **Separate Engine from Content:** Keep `src/features/experience-3d/` decoupled from semantic HTML DOM content.

## 11 Core Subsystems to Implement (`src/features/experience-3d/`)
1. `canvas/UniverseCanvas.tsx` — Persistent `<Canvas>`, ACESFilmic tone mapping, context-loss listeners (`webglcontextlost` / `webglcontextrestored`), dynamic DPR.
2. `scenes/SceneManager.tsx` — Coordinates active chapter mounts/visibility and smooth spatial handoffs.
3. `controllers/ChapterController.ts` — Maps normalized scroll & direct chapter jumps (`00`–`07`) to unified state.
4. `cameras/CameraRig.tsx` — Catmull-Rom / Bezier spline paths, damped look-at targets, pointer parallax, and separate **desktop / tablet / mobile** camera configs.
5. `controllers/ObjectAnimator.ts` — Drives exploded-view radial transforms, `morphTargetInfluences`, and GLSL morph uniforms.
6. `controllers/LightingController.tsx` — Smoothly interpolates key, rim, fill, fog, and environment intensity per chapter + theme.
7. `interactions/InteractionManager.tsx` — Raycast hover/click, drag-to-rotate bounds, zoom limits, focus-lock camera moves, and keyboard proxy sync.
8. `materials/ThemeMaterialManager.ts` — Live-updates PBR palettes, emissives, and holographic glass tokens on `dark` / `light` switch.
9. `controllers/AssetManager.ts` — `GLTFLoader` with Draco/Meshopt + KTX2 decoders, chapter-priority progressive preloading.
10. `performance/AdaptiveQuality.tsx` — Tiered particle budgets, DPR scaling, post-processing toggling, `document.hidden` suspension, idle on-demand rendering.
11. `canvas/WebGLFallback.tsx` — Static fallback (`public/fallbacks/`) for missing WebGL2, context loss, or "Disable 3D Mode".

## Implementing the 4 Mandatory 3D Experiences
- **A. Exploded 3D Objects:** Animate child meshes along calibrated radial/axial vectors relative to object origin; support individual hover/click selection.
- **B. Holographic 3D Interfaces:** Build `HolographicPanel3D` with real 3D spatial depth, multi-layer frames, translucent physical/shader glass, dynamic canvas/HTML-free telemetry textures, and camera-facing damping.
- **C. Cinematic Camera Fly-Throughs:** Use smooth spline curves + easing (`power2.inOut` / `cubic`) and mobile-specific vertical framing (never scale desktop paths down).
- **D. Actual Object Morphing:** Combine glTF shape keys (`morphTargetInfluences`), matching-topology interpolation, custom vertex displacement shaders, and particle-assisted transitions. **Never** fake morphing with opacity crossfades alone.

## Memory & Verification
- Dispose geometries, materials, and textures on unmount; assert `gl.info.memory` stays bounded across `00` → `07` → `00` sweeps.
