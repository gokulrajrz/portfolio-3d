# AGENTS.md — Project: Engineering Universe

Workspace-level instructions for **Project: Engineering Universe** (Gokul Raj's immersive 3D portfolio).
Read the project specifications in `docs/` and activate the matching workspace skills in `.agents/skills/` before executing specialized work.

---

## 1. Authoritative Documentation Map

- `docs/DESIGN.md` — Creative direction, brand positioning, 12 verified experience areas, 4 featured pillars, 9-part case study schema, adaptive dark/light themes, responsive strategy, UX controls, content integrity rules.
- `docs/STORYBOARD.md` — Continuous 8-chapter narrative (`00` Awakening through `07` Connection) and 4 mandatory advanced 3D experiences.
- `docs/ARCHITECTURE.md` — Next.js App Router + React 19 + R3F v9 + GSAP stack, 11 core 3D engine subsystems, `src/` directory layout, Cloudflare Pages static-first deployment.
- `docs/ASSET_PIPELINE.md` — Live Blender 5.1+ MCP workflow, 6 required `.blend` projects (`assets/blender/`), `.glb` export/compression (`public/models/`), browser verification gate.
- `docs/PERFORMANCE.md` — LCP/INP/CLS/FPS/Lighthouse targets, adaptive quality, visibility suspension, memory disposal, WebGL fallback, WCAG accessibility.
- `docs/TESTING.md` — Vitest, Playwright, `axe-core`, performance profiling, visual screenshot verification matrix.
- `docs/IMPLEMENTATION_ROADMAP.md` — Phases 1–8 execution plan and 16-point Definition of Done.

---

## 2. Workspace Skills (`.agents/skills/`)

Activate the relevant skill before working in its domain:
- `engineering-universe-orchestrator` — Multi-phase execution, Definition of Done tracking, cross-system integration.
- `blender-mcp-pipeline` — Live Blender 5.1+ MCP inspection, modeling, shape keys, PBR baking, preview renders, and `.glb` export.
- `r3f-cinematic-engine` — Persistent R3F v9 Canvas, 11 core 3D subsystems, camera splines, holographic 3D UI, morph shaders, disposal, and fallbacks.
- `chapter-storytelling-builder` — Implementing Chapters `00`–`07` as one continuous spatial narrative with non-gated interactive exploration.
- `content-and-brand-guardrails` — Authoring `src/content/` for Gokul Raj with strict anti-fabrication and confidentiality rules.
- `portfolio-qa-and-perf` — Vitest, Playwright, `axe-core`, FPS/Web Vitals profiling, screenshot QA, and Cloudflare Pages static build checks.

## 2b. Workspace Lifecycle Hooks (`.agents/hooks.json`)

Consistency guardrails are enforced automatically via `.agents/hooks.json` and `.agents/hooks/*.py`:
- `SessionStart` (`session_start.py`) — Injects core architecture, Blender MCP, confidentiality, and DoD reminders.
- `PreToolUse` on `write_file|edit_file` (`pre_file_guard.py`) — Blocks `.blend` in `public/`/`out/`/`src/`, `.glb`/`.gltf` in `src/`, `.gitignore` entries hiding `*.blend`/`assets/blender/`, secret/DB connection strings, wheel-hijacking (`wheel.preventDefault()`), per-chapter `<Canvas>` tags, and `AGENTS.md` > 24 KB.
- `PreToolUse` on `call_mcp_tool` (`pre_mcp_guard.py`) — Enforces confirmation (`force_ask`) before `supabase-*` or cost-bearing Blender media tools (`generate_image`/`generate_video`), and requires non-empty `user_prompt` on Blender inspection/execution calls.
- `Stop` (`stop_consistency_gate.py`) — Verifies `README.md`, required `docs/*.md`, `AGENTS.md` byte budget, `.agents/skills/*/SKILL.md` frontmatter, zero `.blend` leakage, `tsconfig.json` `"strict": true`, and—once chapter code or `out/` exists—all 8 chapters plus all 6 `.blend` sources & `.glb` exports.

---

## 3. Non-Negotiable Operating Rules

### General & Git Hygiene
- Inspect existing files and scenes before modifying anything; preserve working functionality and never overwrite user assets.
- Keep code modular, strict TypeScript (`strict: true`), and free of unnecessary dependencies; verify package compatibility before installing.
- Do **not** stop after generating a plan, wireframe, or prototype—drive implementation toward the 16-point Definition of Done unless blocked by an explicit external dependency.
- **Never** commit, push, or deploy without explicit user authorization.
- Make reasonable engineering decisions autonomously; only ask the user when genuinely ambiguous or blocked.

### Blender 5.1+ & Live MCP Protocol
- Inspect the MCP tools actually exposed in the current session first; never assume undocumented MCP tool names.
- Verify live Blender MCP connectivity and inspect the currently open Blender scene before creating or altering objects.
- Always use the **currently running live Blender application** via MCP for modeling, materials, lighting, cameras, animation, and preview renders.
- **Never** launch a second Blender instance or use headless/background Blender (`blender -b`) as the default workflow.
- **Never** overwrite existing user Blender projects; work in dedicated portfolio scenes (`EngineeringUniverse_*`) and organized collections.
- Keep all 6 editable `.blend` source files in `assets/blender/` inside the project repository (do **not** `.gitignore` `*.blend` — keep them for ongoing 3D refinement, while excluding them from `public/` and `out/`) and export Draco/Meshopt-compressed `.glb` files to `public/models/`.
- Inspect real screenshots/renders after creating assets and verify every exported `.glb` inside the actual browser Three.js/R3F renderer.
- If Blender MCP is disconnected or unavailable: report the exact failure, run only non-destructive diagnostics, **never** pretend Blender operations succeeded, and **never** substitute CSS/SVG/2D canvas drawings or primitive Three.js placeholders for real Blender 3D geometry.

### Mandatory 3D & Storytelling Standards
- **No Hero-Only Shortcut:** Implement all **8 chapters** (`00` Awakening → `07` Connection) as one continuous experience—never stop after building only a hero section.
- Implement all **4 mandatory advanced 3D experiences** with genuine Three.js/Blender geometry:
  1. **Exploded 3D objects** (independent part transforms, raycast selection, PBR lighting)
  2. **Holographic 3D interfaces** (multi-layer depth, glass shaders, animated telemetry, readable spatial framing)
  3. **Cinematic camera fly-throughs** (curved spline paths, smooth damping, look-at interpolation, dedicated mobile choreography)
  4. **Actual object morphing** (Blender shape keys / glTF morph targets, matching topology, custom shaders, particle transitions—**never** opacity crossfades alone)
- Keep one **persistent WebGL `<Canvas>`** across chapters; keep the 3D engine separate from semantic HTML.
- Use **native vertical scrolling** with GSAP ScrollTrigger—**never** hijack the scroll wheel.
- Support direct route/deep-link navigation (`/`, `/about`, `/work`, `/lab`, `/contact`), light/dark/system themes updating both HTML and 3D lighting/materials, and dedicated mobile vertical compositions (never merely scale desktop down).
- Provide always-accessible controls: Pause/Resume, Replay Chapter, Skip Intro, Previous/Next/Direct Chapter Nav, Reduced-Motion, and Disable 3D Mode.

### Content Integrity & Confidentiality
- Portfolio owner: **Gokul Raj** (`Product Engineering Lead | Full-Stack Engineer | Systems Architecture | AI Engineering`).
- **Never** invent achievements, metrics, percentages, dates, employment history, or business outcomes.
- Use clearly labeled editable placeholders in `src/content/` whenever verified details are missing.
- **Never** expose confidential Rareminds or SkillPassport production data, schemas, credentials, or proprietary internals; use sanitized architectural abstractions.
- **Never** fabricate live AI execution in Chapter 04—present honest visualizations of AI engineering patterns.
- **Never** gate the résumé, project case studies, or contact info behind completing a game or scroll sequence, and never trap essential content exclusively inside WebGL.

### Verification & Honesty
- Run Vitest, Playwright, `axe-core`, performance/memory checks, and `next build` static export after final edits.
- Keep `README.md` updated whenever project structure, scripts, routes, 3D assets, or phase/verification status changes, using only verified facts and test outputs.
- Inspect real rendered browser screenshots across desktop and mobile; fix defects instead of merely reporting them.
- Never claim unexecuted tests or unverified metrics passed; document any remaining gaps or placeholders honestly.
