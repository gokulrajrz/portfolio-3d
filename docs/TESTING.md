# Testing, Profiling & Visual QA Matrix — Project: Engineering Universe

## 1. Testing Stack

- **Unit & Integration Tests:** `Vitest` (`tests/unit/`, `tests/integration/`)
- **End-to-End & Responsive Tests:** `Playwright` (`tests/e2e/`)
- **Accessibility Audits:** `@axe-core/playwright`
- **Visual Regression & Screenshot QA:** Playwright screenshots (`tests/visual/`) + manual inspection of rendered frames
- **Performance & Memory Profiling:** Lighthouse CLI / Chrome DevTools Trace + `renderer.info` telemetry assertions

---

## 2. Mandatory Verification Coverage

Every item below must be executed and verified against the running build before declaring completion:

| Category | Required Checks | Pass Criteria |
| :--- | :--- | :--- |
| **1. Chapters & Continuity** | Traverse Chapters `00` → `07` via native scroll and direct chapter jump controls | All 8 chapters render cleanly, transitions connect continuously, no stuck states |
| **2. Camera Choreography** | Inspect camera position, target, FOV, and bounds across chapters and desktop/tablet/mobile viewports | Zero NaN transforms, no clipping inside meshes, smooth easing |
| **3. 3D Interactions** | Test pointer parallax, drag-to-rotate, zoom, hover highlight, Chapter 01 exploded selection, Chapter 02 holographic panels, Chapter 03 architecture node focus + edge illumination, Chapter 05 stage inspection | Selection opens matching contextual content and smoothly focuses camera |
| **4. Morphing & Exploded Views** | Verify `morphTargetInfluences` / shader interpolation in Chapter 06 and radial offsets in Chapter 01 | Genuine geometric deformation & multi-part separation verified (not opacity fade) |
| **5. Theme Switching** | Toggle `dark` ↔ `light` ↔ `system` | Both HTML CSS tokens and 3D scene background/lights/materials update simultaneously |
| **6. Mobile & Touch** | Emulate mobile & tablet viewports + touch events + test on actual mobile hardware when available | Vertical composition legible, touch drag/tap responsive, no horizontal overflow |
| **7. Accessibility & Controls** | Run `axe-core` across `/`, `/about`, `/work`, `/lab`, `/contact`; test keyboard-only nav, Pause/Resume, Replay, Skip Intro, Reduced-Motion, Disable 3D | Zero critical/serious `axe-core` violations; all controls functional; résumé & contact never gated |
| **8. Direct Navigation** | Load `/about`, `/work`, `/lab`, `/contact`, and chapter deep links directly (cold load) | Correct route/chapter state hydrates without requiring Chapter 00 playback |
| **9. Asset & WebGL Fallback** | Verify all `.glb`/texture requests return `200`, zero missing decoders; simulate `webglcontextlost` & `Disable 3D` | Clean static fallback renders with zero broken UI |
| **10. Console & Memory** | Capture browser console & page errors during full tour; sample `gl.info.memory` before/after cycles | Zero uncaught exceptions/console errors; stable geometry/texture counts |
| **11. Performance** | Measure LCP, INP, CLS, FPS (desktop & mobile), and Lighthouse mobile score | Verify against targets (`LCP <= 2.5s`, `INP <= 200ms`, `CLS <= 0.1`, Mobile LH `>= 90`, `60 FPS` desktop / `30-60 FPS` mobile) |
| **12. Production Build** | Run `npm run build` (Next.js static export) and serve static output for E2E smoke test | Build exits `0`, zero TypeScript strict errors, `.blend` excluded from `out/` |

---

## 3. Defect & Honesty Rule

- **Fix, Don't Just Report:** Whenever a test, screenshot, or profiler run reveals a visual glitch, clipping issue, contrast bug, or layout shift, fix the root cause and re-run verification.
- **No Fabricated Results:** Only report tests as passing if executed after the final edit with all asserted cases passing and no relaxed assertions. Document any unverified hardware checks (e.g., if real physical mobile hardware was not attached) explicitly in `docs/PERFORMANCE.md` or final handoff notes.
