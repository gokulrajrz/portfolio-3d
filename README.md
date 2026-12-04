# Project: Engineering Universe — Gokul Raj

Immersive, interactive 3D engineering portfolio for **Gokul Raj** (*Product Engineering Lead | Full-Stack Engineer | Systems Architecture | AI Engineering*), built with Next.js App Router, React 19, TypeScript (`strict: true`), Three.js, React Three Fiber v9, Drei, GSAP ScrollTrigger, Tailwind CSS, and live Blender 5.1+ MCP asset production.

> **Repository:** https://github.com/gokulrajrz/portfolio-3d

---

## Narrative & 3D Architecture

The experience unfolds as one continuous spatial journey across **eight interconnected chapters** driven by native vertical scrolling, spline camera choreography, and interactive 3D inspection:

| Chapter | Title | Core Experience |
| :--- | :--- | :--- |
| `00` | **The Awakening** | Particle convergence, core ignition, `"Engineering what's next."` |
| `01` | **The Engineering Core** | Genuine 3D exploded mechanical components & capability inspector |
| `02` | **The Product Universe** | SkillPassport ecosystem (`Learners`, `Skills`, `Learning journeys`, `Assessments`, `Opportunities`, `Product experiences`) & interactive 3D holographic panels |
| `03` | **The Systems Universe** | Sanitized distributed architecture explorer (`Frontend`, `APIs`, `Authentication`, `Backend services`, `Databases`, `Cloud infrastructure`, `External integrations`) |
| `04` | **The Intelligence Lab** | Architectural visualization of AI model routing, orchestration & reliability |
| `05` | **The Infrastructure Tunnel** | Cinematic fly-through across `Development → Build → Testing → Staging → Production` |
| `06` | **Evolution** | Shape-key / shader geometry morphing & career timeline |
| `07` | **The Connection** | Unified core reassembly & `"Complexity is inevitable. Clarity is engineered."` |

All essential content, case studies (9-section schema), résumé access, and contact links remain directly available in semantic HTML without gating behind any game or scroll sequence.

---

## Tech Stack

- **Web Framework:** Next.js `16.x` (App Router, static export `output: 'export'`), React `19.x`, TypeScript (`strict: true`)
- **3D & Motion:** Three.js, `@react-three/fiber` v9, `@react-three/drei` v10, GSAP + ScrollTrigger
- **Styling & Themes:** Tailwind CSS v4, `next-themes` (`dark`, `light`, `system` synced across HTML and 3D lighting/materials)
- **3D Asset Production:** Blender `5.1+` via live Blender MCP (`assets/blender/*.blend` → `public/models/*.glb`)
- **QA & Testing:** Vitest, Playwright, `@axe-core/playwright`
- **Deployment Target:** Cloudflare Pages (static export with immutable asset cache headers in `public/_headers`)

---

## Project Structure

```text
├── AGENTS.md                  # Workspace-level agent rules
├── .agents/
│   ├── hooks.json             # Lifecycle consistency & safety hooks
│   ├── hooks/                 # SessionStart, PreToolUse, and Stop gate scripts
│   └── skills/                # Modular workspace skills (Blender, R3F, storytelling, QA)
├── docs/
│   ├── DESIGN.md              # Creative direction, brand guardrails, themes, responsive spec
│   ├── STORYBOARD.md          # 8-chapter narrative & 4 mandatory 3D experiences
│   ├── ARCHITECTURE.md        # 11 core 3D subsystems, routes, Cloudflare static export
│   ├── ASSET_PIPELINE.md      # Live Blender 5.1+ MCP workflow & GLB optimization
│   ├── PERFORMANCE.md         # Web Vitals, FPS, memory disposal & WCAG parity
│   ├── TESTING.md             # Vitest, Playwright, axe-core, screenshot QA matrix
│   └── IMPLEMENTATION_ROADMAP.md
├── assets/blender/            # Editable .blend sources (tracked in Git, excluded from web output)
├── public/
│   ├── draco/                 # Local Three.js Draco decoders
│   ├── fallbacks/             # Static fallback visuals for WebGL-off / fallback mode
│   ├── models/                # Exported Draco/Meshopt GLB assets
│   ├── resume/                # Résumé download target
│   └── _headers               # Cloudflare Pages cache policy
├── src/
│   ├── app/                   # Routes: /, /about, /work, /lab, /contact
│   ├── components/            # SiteHeader, UniverseControlsBar, CaseStudyDrawer
│   ├── config/                # Chapter configs, camera presets, 3D theme palettes
│   ├── content/               # Verified profile, case studies, timeline, chapter copy
│   ├── features/
│   │   ├── experience-3d/     # Persistent Canvas, CameraRig, Lighting, AssetManager, etc.
│   │   ├── chapters/          # 8 chapter 3D controllers (Phase 5)
│   │   ├── projects/          # 9-section CaseStudyViewer
│   │   └── theme/             # ThemeProvider
│   ├── hooks/                 # Viewport tier, reduced-motion, shared UniverseProvider
│   ├── lib/three/             # Spline choreography & GPU disposal helpers
│   ├── styles/                # Tailwind & Light/Dark design tokens
│   └── types/                 # Strict TypeScript domain contracts
└── tests/                     # Vitest unit/integration & Playwright E2E/visual specs
```

---

## Getting Started

### Prerequisites
- Node.js `>= 20` (tested on `v24.22.2`) and `npm`
- Blender `5.1+` with the **Blender MCP** addon enabled for live 3D asset creation

### Local Development

```bash
npm install
npm run dev
```

### Verification Commands

```bash
npm run typecheck   # TypeScript strict check (tsc --noEmit)
npm run test        # Vitest unit suite
npm run build       # Static Next.js export -> out/
npm run test:e2e    # Playwright E2E + axe-core + responsive tests
```

---

## Current Build Status

- **Completed:** Documentation (`docs/`), workspace agent rules/skills/hooks (`AGENTS.md`, `.agents/`), Phase 1 project scaffold, Phase 2 semantic web foundation (`/`, `/about`, `/work`, `/lab`, `/contact`, themes, controls, typed content & placeholders), and Phase 4 persistent R3F 3D engine core (`tsc --noEmit` & Vitest passing).
- **Next:** Connect live Blender 5.1+ MCP (`Start MCP Server`) to execute **Phase 3** (producing the 6 `.blend` sources in `assets/blender/` and `.glb` exports in `public/models/`), wire **Phase 5** chapter 3D scenes, and complete **Phases 7–8** Playwright/Lighthouse/screenshot validation and `next build` static export.

---

## Documentation Index

- [Design System & Content Guardrails](docs/DESIGN.md)
- [8-Chapter Storyboard](docs/STORYBOARD.md)
- [Technical Architecture](docs/ARCHITECTURE.md)
- [Blender Asset Pipeline](docs/ASSET_PIPELINE.md)
- [Performance & Accessibility](docs/PERFORMANCE.md)
- [Testing & QA Matrix](docs/TESTING.md)
- [Implementation Roadmap & Definition of Done](docs/IMPLEMENTATION_ROADMAP.md)
