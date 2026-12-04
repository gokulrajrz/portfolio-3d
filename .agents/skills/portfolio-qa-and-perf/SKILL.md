---
name: portfolio-qa-and-perf
description: >-
  Executes optimization, accessibility auditing, cross-viewport Playwright E2E
  testing, Vitest unit checks, visual screenshot inspection, and Cloudflare Pages
  static build validation. Use during Phase 7 and Phase 8 or whenever verifying
  performance, themes, WebGL fallbacks, or production builds.
---

# Portfolio QA, Performance & Deployment Runbook

References: [PERFORMANCE.md](../../../docs/PERFORMANCE.md), [TESTING.md](../../../docs/TESTING.md), [ARCHITECTURE.md](../../../docs/ARCHITECTURE.md)

## Performance & Optimization Checklist
1. **Targets to Measure (Never Assume):**
   - `LCP <= 2.5s`, `INP <= 200ms`, `CLS <= 0.1`
   - Lighthouse mobile performance `>= 90`
   - Desktop `60 FPS`, Mobile `30–60 FPS`
2. **Runtime Guards:**
   - Verify progressive asset preloading (Chapter 00 first, downstream chapters lazy/idle).
   - Verify `AdaptiveQuality` scales DPR/particles/post-processing across desktop, tablet, and mobile.
   - Verify `document.hidden` suspends loop ticks and idle state switches to on-demand rendering.
   - Verify `gl.info.memory.geometries` and `.textures` do not leak across full `00` → `07` → `00` traversals.
   - Verify `webglcontextlost` / `webglcontextrestored` and static `public/fallbacks/` rendering.

## Automated & Visual Verification Sequence
1. **Unit & Integration (`Vitest`):** Run `npm run test` covering chapter state math, camera spline interpolation, content schema validation, and theme bridges.
2. **Static Production Build (`Cloudflare Pages`):**
   - Run `npm run build` (Next.js static export `output: 'export'`).
   - Confirm `out/` contains zero `.blend` files and all `public/models/*.glb` + `public/fallbacks/*` resolve.
3. **E2E & Accessibility (`Playwright` + `axe-core`):**
   - Test all 8 chapters, chapter controls (Pause, Replay, Skip Intro, Direct Jump, Reduced Motion, Disable 3D), and all 3D interactions (Chapter 01 exploded selection, Chapter 02 holographic panels, Chapter 03 node focus/subdue, Chapter 05 stage inspection, Chapter 06 morphing).
   - Test Light, Dark, and System theme updates across both HTML and 3D canvas.
   - Test cold direct navigation to `/`, `/about`, `/work`, `/lab`, `/contact`.
   - Test desktop, tablet, and mobile touch viewports; check zero critical/serious `axe-core` issues and zero console/page errors.
4. **Visual Screenshot Inspection:**
   - Capture real browser screenshots across desktop + mobile in Dark & Light modes and visually inspect composition, contrast, holographic readability, and WebGL alignment.
   - Fix every discovered defect and re-run checks before reporting success.
5. **README & Real Hardware Note:** Update `README.md` to reflect final verified commands, build status, and any unverified limitations (e.g., if real physical mobile hardware was not attached, record that explicitly).
