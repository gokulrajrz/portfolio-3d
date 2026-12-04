# Technical Architecture — Project: Engineering Universe

## 1. Technology Stack

Verify version compatibility prior to installation and preserve any existing working dependencies:
- **Framework:** Next.js (App Router), React 19, TypeScript (`strict: true`)
- **3D Engine:** Three.js, React Three Fiber v9 (`@react-three/fiber`), React Three Drei (`@react-three/drei`)
- **Animation & Scroll:** GSAP + GSAP ScrollTrigger
- **Styling & Theming:** Tailwind CSS, `next-themes`
- **Testing & QA:** Vitest, Playwright, `@axe-core/playwright`

---

## 2. Core Architectural Principles

1. **Persistent WebGL Canvas:** Mount one persistent `<Canvas>` in the root experience shell. **Never** unmount or recreate the WebGL context during chapter transitions.
2. **Engine / Semantic Content Separation:** Keep the 3D scene graph, controllers, and animation state strictly separated from semantic HTML content (`src/content/` and accessible DOM sections/panels).
3. **Native Scroll Synchronization:** Use native browser scrolling paired with GSAP ScrollTrigger timelines. **Never** hijack the scroll wheel (`preventDefault` on wheel events is forbidden).
4. **Direct Route & Deep-Link Support:** Navigating directly to `/`, `/about`, `/work`, `/lab`, `/contact`, or a specific `#chapter-03` anchor must hydrate cleanly into the correct chapter/camera state without requiring sequential playback from Chapter 00.

---

## 3. Core 3D Engine Subsystems (`src/features/experience-3d/`)

| Subsystem | Location | Responsibility |
| :--- | :--- | :--- |
| **1. Persistent WebGL Canvas** | `canvas/UniverseCanvas.tsx` | Single R3F `<Canvas>` with tone mapping, context-loss listeners, dynamic DPR, and `frameloop` control (`always` vs `demand`). |
| **2. Scene Manager** | `scenes/SceneManager.tsx` | Coordinates active chapter visibility, shared spatial anchors, seamless inter-chapter object handoffs, and disposal boundaries. |
| **3. Chapter Controllers** | `controllers/ChapterController.ts` & `src/features/chapters/*` | Maps normalized scroll progress `[0..1]` and discrete chapter states (`00`–`07`) to scene parameters, camera waypoints, and UI state. |
| **4. Camera Choreography Controller** | `cameras/CameraRig.tsx` | Drives Catmull-Rom / cubic Bezier curved paths, smooth damping, look-at target interpolation, pointer parallax, and responsive desktop/tablet/mobile rigs. |
| **5. Object Animation Controller** | `controllers/ObjectAnimator.ts` | Coordinates GSAP timelines, exploded-view offsets, morph target weights (`morphTargetInfluences`), and shader transition uniforms. |
| **6. Lighting Controller** | `controllers/LightingController.tsx` | Animates key, rim, fill, hemisphere, and volumetric/fog parameters smoothly per chapter and theme (`dark` vs `light`). |
| **7. Interaction Manager** | `interactions/InteractionManager.tsx` | Manages raycast hover/click selection, pointer-reactive tilt, orbit/drag bounds, keyboard proxy sync, and focus-lock camera moves. |
| **8. Theme-Aware Material Manager** | `materials/ThemeMaterialManager.ts` | Updates shared PBR material palettes, emissive intensities, glass refraction/opacity, and environment maps when `next-themes` changes. |
| **9. Asset Loading Manager** | `controllers/AssetManager.ts` | Configures `GLTFLoader` with Draco/Meshopt + KTX2 decoders, progressive chapter-priority preloading, and loading progress state. |
| **10. Adaptive Quality Manager** | `performance/AdaptiveQuality.tsx` | Monitors frame timing / device tier (`desktop` / `tablet` / `mobile`), scales DPR, adjusts particle counts, toggles post-processing, and pauses when hidden. |
| **11. WebGL Fallback System** | `canvas/WebGLFallback.tsx` | Detects missing WebGL2, context loss, or user "Disable 3D Mode" preference; renders curated static visuals (`public/fallbacks/`) + full interactive HTML experience. |

---

## 4. Repository Directory Structure

```text
src/
  app/
    layout.tsx
    page.tsx                  # Continuous 8-chapter Engineering Universe experience
    about/page.tsx            # Profile, philosophy, career timeline & capabilities
    work/page.tsx             # Case studies index & SkillPassport deep dive
    lab/page.tsx              # AI engineering & interactive systems architecture lab
    contact/page.tsx          # Contact, résumé download & external links

  components/
    ui/                       # Reusable accessible UI primitives (buttons, drawers, badges, modals)
    layout/                   # Header, chapter HUD, fallback layouts, theme switcher
    navigation/               # Chapter jump bar, skip intro, playback & accessibility controls

  features/
    experience-3d/
      canvas/                 # Persistent Canvas, WebGLFallback, context-loss guard
      scenes/                 # SceneManager, HolographicPanel3D, ParticleField
      cameras/                # CameraRig, responsive spline definitions
      controllers/            # Chapter, Object, Lighting, Asset controllers
      materials/              # ThemeMaterialManager, custom morph/hologram shaders
      interactions/           # Selection raycaster, orbit/drag controller, hover states
      performance/            # AdaptiveQuality, FPS monitor, idle demand controller

    chapters/
      awakening/              # Chapter 00: Particle convergence & core assembly
      core/                   # Chapter 01: Exploded mechanical core & capability inspector
      products/               # Chapter 02: Product ecosystem & holographic SkillPassport UI
      architecture/           # Chapter 03: Distributed systems explorer
      intelligence/           # Chapter 04: AI routing, orchestration & reliability lab
      infrastructure/         # Chapter 05: Dev -> Build -> Test -> Staging -> Prod tunnel
      evolution/              # Chapter 06: Actual geometry morphing & career timeline
      connection/             # Chapter 07: Core reassembly & closing clarity composition

    projects/                 # Case study viewer, 9-section structured renderer
    theme/                    # ThemeProvider & 3D theme bridge hook

  content/
    profile/                  # Gokul Raj bio, positioning, 12 experience areas, links
    projects/                 # Sanitized project metadata & 9-part case study data
    experience/               # Career timeline & philosophy entries (with placeholders)
    chapters/                 # Narrative copy, titles, metadata for Chapters 00–07

  hooks/                      # useReducedMotion, useViewportTier, useChapterNavigation
  lib/                        # GSAP setup, math/spline utilities, Three disposal helpers
  config/                     # Quality presets, theme 3D tokens, chapter config
  types/                      # Strict TypeScript interfaces for chapters, nodes, projects
  styles/                     # Global styles, Tailwind tokens, focus/a11y utilities

assets/
  blender/                    # Editable .blend sources (NEVER bundled into web output)
  references/                 # Visual moodboards, render previews, topology notes

public/
  models/                     # Optimized Draco/Meshopt GLBs exported from Blender
  textures/                   # Baked PBR / KTX2 textures
  environments/               # Lightweight HDR/EXR environment maps
  images/                     # Editorial & project imagery
  fallbacks/                  # Static high-res chapter renders for WebGL-off/fallback mode
  resume/                     # Downloadable résumé PDF (placeholder/verified)

tests/
  unit/                       # Vitest unit tests (controllers, math, content schemas)
  integration/                # Component, theme-bridge, and state-sync tests
  e2e/                        # Playwright E2E, responsive, direct-nav, a11y (axe-core)
  visual/                     # Screenshot comparison & render sanity specs

docs/                         # DESIGN, STORYBOARD, ARCHITECTURE, ASSET_PIPELINE, PERFORMANCE, TESTING, IMPLEMENTATION_ROADMAP
```

---

## 5. Deployment Strategy (Cloudflare-Compatible)

- **Pre-Check:** Inspect the existing repository and any deployment config (`package.json`, `next.config.*`, `wrangler.*`) before locking the final build strategy.
- **Primary Target:** Static-first Next.js export (`output: 'export'` in `next.config.*`) deployed to **Cloudflare Pages** when suitable.
- **Dynamic Guardrail:** Do not introduce server-side state, Node-only runtime APIs, or an unnecessary VPS. Only evaluate Cloudflare Workers / OpenNext if an explicit dynamic backend requirement emerges.
- **Bundle & Source Retention Hygiene:**
  - Keep all 6 `assets/blender/*.blend` source files in the project repository for ongoing 3D refinement (do **not** exclude `*.blend` in `.gitignore`; only ignore Blender autosave backups such as `*.blend1` if desired), while keeping `assets/` completely outside `public/` and the `out/` build output.
  - Serve optimized `.glb` files and compressed textures from `public/models/` and `public/textures/` with immutable cache headers (`_headers` for Cloudflare Pages).
  - Verify static asset paths resolve cleanly under static export without Next Image Optimization server dependency (`images: { unoptimized: true }` if using `output: 'export'`).
