# Implementation Roadmap & Definition of Done — Project: Engineering Universe

## Current Workspace & Environment Baseline

- **Workspace Path:** `/run/media/gokul/Development/Projects/Portfolios/p1` (currently empty — no pre-existing app or deployment files).
- **Available CLI Tools:** `node`, `npm`, `git`, `/usr/bin/python3` (verified).
- **Workspace Consistency Hooks:** Configured in `.agents/hooks.json` with zero-dependency Python 3 scripts in `.agents/hooks/` (`session_start.py`, `pre_file_guard.py`, `pre_mcp_guard.py`, `stop_consistency_gate.py`).
- **Blender MCP Status (Verified via `blender/get_addon_status`):**
  - The `blender` MCP server **is** registered and exposes 12 tools (`get_addon_status`, `get_scene_info`, `execute_blender_code`, `look`, `search_assets`, `import_asset`, `generate_3d`, `generate_gaussian_world`, `generate_image`, `generate_video`, `disable_telemetry`, `record_trajectory_feedback`).
  - However, the live addon handshake currently fails with:
    `Addon handshake failed: Communication error with Blender: Connection closed before receiving any data` (`expected_protocol_version: 17`).
  - **Action Required Before Phase 3:** Ensure Blender 5.1+ is open, install/update the addon if needed (`uvx mcp-for-blender install-addon`), enable **Interface: Blender MCP** in Blender Preferences → Add-ons, click **Start MCP Server**, and re-verify via `get_addon_status` and `get_scene_info`.

---

## 8-Phase Execution Plan

### Phase 1: Repository & Environment Audit
- Scaffold or audit Next.js App Router + TypeScript strict configuration.
- Verify Blender MCP connectivity, inspect exposed MCP tools, and inspect the open Blender scene non-destructively.
- Audit compatibility of React 19, Three.js, React Three Fiber v9, Drei, GSAP, Tailwind CSS, `next-themes`, Vitest, and Playwright.
- Confirm docs (`DESIGN.md`, `STORYBOARD.md`, `ARCHITECTURE.md`, `ASSET_PIPELINE.md`, `PERFORMANCE.md`, `TESTING.md`) are up to date.

### Phase 2: Web Foundation & Semantic Architecture
- Initialize project skeleton matching `src/` directory layout.
- Implement Tailwind + `next-themes` Light/Dark/System design tokens.
- Build semantic HTML layout, navigation (`/`, `/about`, `/work`, `/lab`, `/contact`), chapter HUD, playback/accessibility controls, and SEO metadata.
- Create structured typed content modules (`src/content/`) with verified info and editable placeholders.

### Phase 3: Blender 5.1+ Live Asset Production (via Blender MCP)
- Produce all 6 `.blend` projects in `assets/blender/` using dedicated portfolio scenes & organized collections:
  1. `engineering-core.blend`
  2. `product-universe.blend`
  3. `architecture-universe.blend`
  4. `intelligence-lab.blend`
  5. `infrastructure-tunnel.blend`
  6. `morphing-geometry.blend`
- Render preview shots inside Blender, inspect visual quality, and refine topology/materials/pivots.
- Export Draco/Meshopt-compressed `.glb` assets into `public/models/`.

### Phase 4: Persistent 3D Engine
- Build the 11 core subsystems in `src/features/experience-3d/`:
  - Persistent Canvas, SceneManager, ChapterController, CameraRig, ObjectAnimator, LightingController, InteractionManager, ThemeMaterialManager, AssetManager (Draco/Meshopt/KTX2), AdaptiveQuality, WebGLFallback.
- Verify every Blender `.glb` loads cleanly in the live browser renderer.

### Phase 5: Eight-Chapter Storytelling & 4 Mandatory 3D Experiences
- Implement Chapters `00` through `07` as one continuous spatial experience.
- Deliver all 4 mandatory advanced 3D experiences:
  - A. Exploded 3D objects (`Chapter 01`)
  - B. Holographic 3D interfaces (`Chapters 02, 04`)
  - C. Cinematic spline camera fly-throughs (`All chapters, especially 00, 03, 05`)
  - D. Actual shape-key/shader geometry morphing (`Chapter 06`)
- Connect GSAP ScrollTrigger choreography using native scroll (no scroll hijacking).

### Phase 6: Content & Case Study Integration
- Populate verified experience areas, 4 project pillars, SkillPassport 9-section case study (sanitized), Distributed Auth Explorer, AI Engineering patterns, and Career Timeline (placeholders where dates/metrics are unverified).
- Integrate résumé download (`public/resume/`), LinkedIn, and contact page/actions.

### Phase 7: Optimization & Responsive Polish
- Tune desktop (`60 FPS`), tablet, and mobile (`30–60 FPS` vertical compositions) camera rigs and LODs.
- Implement progressive chapter preloading, visibility suspension, idle on-demand rendering, and GPU disposal checks.
- Generate static high-res fallback renders in `public/fallbacks/` for Disable-3D / WebGL-fallback mode.

### Phase 8: Production Validation
- Run Vitest unit/integration suite, Playwright E2E + visual screenshot tests, and `axe-core` accessibility audits.
- Profile LCP, INP, CLS, Lighthouse mobile score, and GPU memory stability.
- Run `npm run build` (static export for Cloudflare Pages), verify zero `.blend` leakage into build output, inspect real browser screenshots, fix any defects, and document remaining limitations.

---

## 16-Point Definition of Done

The project is complete **only** when every point below is verified:
1. All eight storytelling chapters (`00`–`07`) are implemented as one continuous experience.
2. All four mandatory advanced 3D experiences (exploded 3D, holographic 3D UI, cinematic fly-throughs, actual geometry morphing) are implemented.
3. Actual Blender-created `.glb` assets are integrated.
4. The live Blender MCP workflow was used and verified.
5. Editable `.blend` source files are saved in `assets/blender/`.
6. Optimized `.glb` assets are exported to `public/models/`.
7. Camera choreography works across desktop, tablet, and mobile.
8. Object morphing works via genuine geometry/shape-key/shader transformation.
9. Holographic 3D interfaces are interactive and readable.
10. Desktop and mobile experiences both work with tailored compositions.
11. Adaptive light/dark/system themes update both HTML and the 3D universe.
12. Accessibility requirements (semantic HTML, keyboard nav, reduced motion, disable-3D, `axe-core`) are met.
13. Performance metrics (LCP, INP, CLS, FPS, Lighthouse mobile) are measured.
14. Browser tests (Vitest, Playwright, visual screenshots) are executed after final edits.
15. The production static build succeeds cleanly for Cloudflare Pages.
16. Any remaining limitations or placeholders awaiting user data are explicitly documented.
